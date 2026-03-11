// Cloudflare R2 - L2 Aegis (conta aegisfiles)
// Copy this file to config.js and fill in your credentials
// Get credentials from: Cloudflare Dashboard > R2 > Manage R2 API Tokens

export const r2Config = {
  accountId: 'bb606f3821d5098625f7b5c5bbd5c7b7',
  bucketName: 'aegisfiles',
  endpoint: 'https://bb606f3821d5098625f7b5c5bbd5c7b7.r2.cloudflarestorage.com',
  accessKeyId: 'your_access_key_id_here',
  secretAccessKey: 'your_secret_access_key_here',
  region: 'auto', // R2 uses 'auto' as region
};

