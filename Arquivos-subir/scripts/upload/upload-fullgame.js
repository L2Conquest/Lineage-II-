import { S3Client, HeadBucketCommand } from "@aws-sdk/client-s3";
import { Upload } from "@aws-sdk/lib-storage";
import { statSync, createReadStream } from "fs";
import { basename } from "path";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import dotenv from "dotenv";

// Load environment variables from Arquivos-subir/.env (ou raiz, se já estiver configurado)
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// R2 Configuration (conta aegisfiles)
const config = {
  accountId: process.env.R2_ACCOUNT_ID || "bb606f3821d5098625f7b5c5bbd5c7b7",
  bucketName: process.env.R2_BUCKET_NAME || "aegisfiles",
  endpoint:
    process.env.R2_ENDPOINT ||
    `https://${process.env.R2_ACCOUNT_ID || "bb606f3821d5098625f7b5c5bbd5c7b7"}.r2.cloudflarestorage.com`,
  accessKeyId: process.env.R2_ACCESS_KEY_ID,
  secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
  region: process.env.R2_REGION || "auto",
};

if (!config.accessKeyId || !config.secretAccessKey) {
  console.error("❌ Erro: R2_ACCESS_KEY_ID e R2_SECRET_ACCESS_KEY devem ser configurados!");
  console.error("   Preencha Arquivos-subir/.env com as credenciais da conta aegisfiles.");
  process.exit(1);
}

const s3Client = new S3Client({
  region: config.region,
  endpoint: config.endpoint,
  credentials: {
    accessKeyId: config.accessKeyId,
    secretAccessKey: config.secretAccessKey,
  },
  forcePathStyle: true,
});

async function main() {
  console.log("🚀 Cloudflare R2 - Upload do jogo full (ZIP)");
  console.log("=".repeat(60));

  // Confere bucket
  try {
    await s3Client.send(new HeadBucketCommand({ Bucket: config.bucketName }));
    console.log(`✅ Bucket "${config.bucketName}" acessível\n`);
  } catch (error) {
    console.error(`❌ Erro ao acessar bucket "${config.bucketName}": ${error.message}`);
    process.exit(1);
  }

  // Caminho local do ZIP
  // Se não for passado via linha de comando, usa o padrão na pasta arquivos/jogofull
  const localPathArg = process.argv[2];
  const localPath =
    localPathArg ||
    join(
      // sobe para Arquivos-subir
      __dirname,
      "..",
      "..",
      "arquivos",
      "jogofull",
      "L2 - Aegis.zip"
    );

  let fileStats;
  try {
    fileStats = statSync(localPath);
  } catch (error) {
    console.error(`❌ Arquivo não encontrado: ${localPath}`);
    console.error("   Use: node upload-fullgame.js \"caminho/para/SeuArquivo.zip\"");
    process.exit(1);
  }

  const fileName = basename(localPath);
  const r2Key = `fullgame/${fileName}`;

  console.log(`📄 Arquivo local : ${localPath}`);
  console.log(`📦 Tamanho       : ${(fileStats.size / (1024 * 1024)).toFixed(2)} MB`);
  console.log(`📂 Destino no R2 : ${r2Key}\n`);

  const fileStream = createReadStream(localPath);

  try {
    console.log("⏳ Iniciando upload multipart para o R2...");

    const upload = new Upload({
      client: s3Client,
      params: {
        Bucket: config.bucketName,
        Key: r2Key,
        Body: fileStream,
        ContentType: "application/zip",
        CacheControl: "public, max-age=31536000, immutable",
      },
      partSize: 64 * 1024 * 1024, // 64 MB por parte
      leavePartsOnError: false,
    });

    upload.on("httpUploadProgress", (progress) => {
      if (!progress || !progress.loaded) return;
      const loadedMB = progress.loaded / (1024 * 1024);
      const totalMB = fileStats.size / (1024 * 1024);
      const percent = totalMB ? ((loadedMB / totalMB) * 100).toFixed(1) : "0";
      process.stdout.write(
        `\r📡 Enviado: ${loadedMB.toFixed(2)} MB / ${totalMB.toFixed(
          2
        )} MB (${percent}%)`
      );
    });

    await upload.done();

    process.stdout.write("\n");

    console.log("\n✅ Upload concluído com sucesso!");
    console.log("\n📝 URLs de acesso (ajuste conforme seu domínio):");
    console.log(
      `   Via Worker padrão: https://downloads.l2aegis.workers.dev/${r2Key}`
    );
    console.log(
      `   Via domínio customizado (se configurado): https://downloads.l2aegis.com/${r2Key}`
    );
  } catch (error) {
    console.error(`\n❌ Erro ao enviar arquivo para o R2: ${error.message}`);
    process.exit(1);
  }
}

main().catch((err) => {
  console.error("❌ Erro inesperado:", err);
  process.exit(1);
});

