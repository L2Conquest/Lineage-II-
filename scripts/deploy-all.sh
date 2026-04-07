#!/usr/bin/env bash
# Deploy completo: build Vite, Firebase Hosting e Cloud Function (Gen2) com VPC connector.
# Requisitos: Node/npm, firebase CLI, gcloud autenticado, secrets no Secret Manager (DB_*, JWT_*, SMTP_*).
# Saída SMTP pela VPC exige rota à internet (ex.: Cloud NAT na rede do connector); senão use relay com SMTP_HOST.
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

npm run build
firebase deploy --only hosting --project=l2aegis

gcloud functions deploy api \
  --gen2 \
  --region=us-central1 \
  --runtime=nodejs20 \
  --entry-point=api \
  --source=functions \
  --trigger-http \
  --allow-unauthenticated \
  --vpc-connector=projects/l2aegis/locations/us-central1/connectors/serverless-conn \
  --egress-settings=all \
  --set-secrets=DB_HOST=DB_HOST:latest,DB_USER=DB_USER:latest,DB_PASSWORD=DB_PASSWORD:latest,DB_DATABASE=DB_DATABASE:latest,JWT_SECRET=JWT_SECRET:latest,SMTP_USER=SMTP_USER:latest,SMTP_PASSWORD=SMTP_PASSWORD:latest \
  --update-env-vars=FRONTEND_URL=https://l2aegis.org \
  --project=l2aegis

# Opcional (mesclar com o existente): SMTP relay e remetente
# gcloud functions deploy api ... --update-env-vars=FRONTEND_URL=https://l2aegis.org,SMTP_HOST=smtp.seuprovedor.com,SMTP_PORT=587,SMTP_SECURE=false,SMTP_FROM=noreply@l2aegis.org

echo "OK: hosting + function api (us-central1, VPC serverless-conn)."
