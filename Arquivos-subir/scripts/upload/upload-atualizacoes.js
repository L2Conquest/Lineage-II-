import { S3Client, HeadBucketCommand, PutObjectCommand } from "@aws-sdk/client-s3";
import { Upload } from "@aws-sdk/lib-storage";
import { promises as fs } from "fs";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import AdmZip from "adm-zip";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..", "..", "..");
const envPath = path.join(__dirname, "..", "..", ".env");

dotenv.config({ path: envPath });

const config = {
  accountId: process.env.R2_ACCOUNT_ID,
  bucketName: process.env.R2_BUCKET_NAME || "aegisfiles",
  endpoint:
    process.env.R2_ENDPOINT ||
    `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  accessKeyId: process.env.R2_ACCESS_KEY_ID,
  secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
  region: process.env.R2_REGION || "auto",
  workerDomain: (process.env.R2_WORKER_DOMAIN || "https://downloads.l2aegis.workers.dev").replace(/\/$/, ""),
};

if (!config.accountId || !config.accessKeyId || !config.secretAccessKey) {
  console.error("❌ Configure R2_ACCOUNT_ID, R2_ACCESS_KEY_ID e R2_SECRET_ACCESS_KEY no Arquivos-subir/.env");
  process.exit(1);
}

const s3 = new S3Client({
  region: config.region,
  endpoint: config.endpoint,
  credentials: {
    accessKeyId: config.accessKeyId,
    secretAccessKey: config.secretAccessKey,
  },
  forcePathStyle: true,
});

function normalizeSlash(input) {
  return input.replace(/\\/g, "/");
}

function crc32(buffer) {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i += 1) {
    let c = i;
    for (let k = 0; k < 8; k += 1) {
      c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[i] = c >>> 0;
  }

  let crc = 0xffffffff;
  for (let i = 0; i < buffer.length; i += 1) {
    crc = (crc >>> 8) ^ table[(crc ^ buffer[i]) & 0xff];
  }
  return ((crc ^ 0xffffffff) >>> 0).toString(16).padStart(8, "0");
}

async function walkFiles(dir, root = dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const all = [];
  for (const entry of entries) {
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      const nested = await walkFiles(abs, root);
      all.push(...nested);
      continue;
    }
    const lowerName = entry.name.toLowerCase();
    if (lowerName === "manifest.json" || lowerName === "updateinfo.xml") continue;
    if (entry.name.toLowerCase().endsWith(".tmp")) continue;
    const rel = normalizeSlash(path.relative(root, abs));
    all.push({ abs, rel });
  }
  return all;
}

async function uploadZipFromBuffer(zipBuffer, key) {
  const upload = new Upload({
    client: s3,
    params: {
      Bucket: config.bucketName,
      Key: key,
      Body: zipBuffer,
      ContentType: "application/zip",
      CacheControl: "public, max-age=31536000, immutable",
    },
    partSize: 16 * 1024 * 1024,
    leavePartsOnError: false,
  });
  await upload.done();
}

async function main() {
  const sourceDir = process.argv[2]
    ? path.resolve(process.argv[2])
    : path.join(projectRoot, "atualizacoes");
  const prefix = (process.argv[3] || "atualizacoes").replace(/^\/+|\/+$/g, "");

  console.log("🚀 Upload de atualizações para Cloudflare R2");
  console.log(`📁 Pasta local : ${sourceDir}`);
  console.log(`☁️ Prefixo R2   : ${prefix}/`);

  await s3.send(new HeadBucketCommand({ Bucket: config.bucketName }));

  const files = await walkFiles(sourceDir);
  if (!files.length) {
    console.error("❌ Nenhum arquivo encontrado para upload.");
    process.exit(1);
  }

  console.log(`📦 Arquivos encontrados: ${files.length}`);

  const manifest = {
    version: new Date().toISOString().replace(/[-:TZ.]/g, "").slice(0, 14),
    generated: new Date().toISOString(),
    prefix,
    files: {},
  };

  let uploaded = 0;
  for (const file of files) {
    const raw = await fs.readFile(file.abs);
    const isPreZipped = file.rel.toLowerCase().endsWith(".zip");

    let manifestKey, zipKey, zipBuffer, fileHash, fileSize;

    if (isPreZipped) {
      // Arquivo já é um ZIP pré-empacotado (ex: Armorgrp_Classic.dat.zip)
      // Extrai o conteúdo real para calcular o hash correto
      // e faz upload do ZIP original sem re-zipar (evita ZIP duplo)
      const innerZip = new AdmZip(raw);
      const entries = innerZip.getEntries().filter((e) => !e.isDirectory);
      if (!entries.length) {
        console.warn(`⚠️  ZIP sem entradas, ignorando: ${file.rel}`);
        continue;
      }
      const innerContent = entries[0].getData();
      fileHash = crc32(innerContent);   // Hash do arquivo real extraído
      fileSize = innerContent.length;
      manifestKey = normalizeSlash(file.rel).replace(/\.zip$/i, ""); // ex: system/Armorgrp_Classic.dat
      zipKey     = `${prefix}/${manifestKey}.zip`;
      zipBuffer  = raw; // Usa o ZIP original sem re-empacotar
      console.log(`📦 [pré-zip] ${manifestKey} (hash do conteúdo extraído: ${fileHash})`);
    } else {
      // Arquivo regular — empacota em ZIP agora
      fileHash = crc32(raw);
      fileSize = raw.length;
      const zip = new AdmZip();
      zip.addFile(path.basename(file.rel), raw);
      zipBuffer  = zip.toBuffer();
      manifestKey = normalizeSlash(file.rel);
      zipKey      = `${prefix}/${manifestKey}.zip`;
    }

    await uploadZipFromBuffer(zipBuffer, zipKey);

    manifest.files[manifestKey] = {
      hash: fileHash,
      size: fileSize,
      zipSize: zipBuffer.length,
      url: `${config.workerDomain}/${zipKey}`,
    };

    uploaded += 1;
    console.log(`✅ [${uploaded}/${files.length}] ${manifestKey} -> ${zipKey}`);
  }

  const manifestJson = JSON.stringify(manifest, null, 2);
  await s3.send(
    new PutObjectCommand({
      Bucket: config.bucketName,
      Key: `${prefix}/manifest.json`,
      Body: manifestJson,
      ContentType: "application/json; charset=utf-8",
      CacheControl: "no-cache, no-store, must-revalidate",
    })
  );

  console.log("\n✅ Upload concluído.");
  console.log(`🧾 Manifest enviado: ${prefix}/manifest.json`);
  console.log(`🌐 URL do manifest: ${config.workerDomain}/${prefix}/manifest.json`);
  console.log("\n➡️ No launcher, use:");
  console.log(`   VITE_UPDATE_URL=${config.workerDomain}/${prefix}`);
}

main().catch((error) => {
  console.error("❌ Erro no upload:", error.message || error);
  process.exit(1);
});
