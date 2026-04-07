import { S3Client, HeadBucketCommand } from "@aws-sdk/client-s3";
import { Upload } from "@aws-sdk/lib-storage";
import { statSync, createReadStream } from "fs";
import { basename, join, dirname } from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const envPath = join(__dirname, "..", "..", ".env");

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
  console.error("Missing R2_ACCOUNT_ID / R2_ACCESS_KEY_ID / R2_SECRET_ACCESS_KEY in Arquivos-subir/.env");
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
  const localPathArg = process.argv[2];
  const localPath =
    localPathArg ||
    join(__dirname, "..", "..", "arquivos", "launcher", "LauncherAegis.exe");

  let fileStats;
  try {
    fileStats = statSync(localPath);
  } catch {
    console.error(`File not found: ${localPath}`);
    process.exit(1);
  }

  const targetName = basename(localPath);
  const r2Key = `launcher/${targetName}`;

  await s3Client.send(new HeadBucketCommand({ Bucket: config.bucketName }));

  console.log("Uploading launcher to R2");
  console.log(`Local : ${localPath}`);
  console.log(`R2 key: ${r2Key}`);
  console.log(`Size  : ${(fileStats.size / (1024 * 1024)).toFixed(2)} MB`);

  const upload = new Upload({
    client: s3Client,
    params: {
      Bucket: config.bucketName,
      Key: r2Key,
      Body: createReadStream(localPath),
      ContentType: "application/octet-stream",
      CacheControl: "public, max-age=31536000, immutable",
    },
    partSize: 32 * 1024 * 1024,
    leavePartsOnError: false,
  });

  upload.on("httpUploadProgress", (progress) => {
    if (!progress?.loaded) return;
    const loadedMB = progress.loaded / (1024 * 1024);
    const totalMB = fileStats.size / (1024 * 1024);
    const percent = totalMB ? ((loadedMB / totalMB) * 100).toFixed(1) : "0";
    process.stdout.write(`\rUploaded: ${loadedMB.toFixed(2)} / ${totalMB.toFixed(2)} MB (${percent}%)`);
  });

  await upload.done();
  process.stdout.write("\n");

  console.log("Upload complete.");
  console.log(`Worker URL : ${config.workerDomain}/${r2Key}`);
  console.log(`Custom URL : https://downloads.l2aegis.com/${r2Key}`);
}

main().catch((err) => {
  console.error("Upload error:", err.message || err);
  process.exit(1);
});
