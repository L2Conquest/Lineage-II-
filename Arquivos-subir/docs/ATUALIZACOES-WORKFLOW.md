# Workflow de Atualizações (Launcher x Cloudflare R2)

Este fluxo publica os arquivos da pasta `atualizacoes/` no R2 e gera automaticamente o `manifest.json` consumido pelo launcher.

## Como funciona

1. Você coloca/atualiza arquivos em `atualizacoes/` (raiz do projeto).
2. O script de upload:
   - percorre **todos** os arquivos da pasta;
   - cria ZIP individual de cada arquivo;
   - envia para `atualizacoes/<caminho>.zip` no R2;
   - gera `atualizacoes/manifest.json` com hash CRC32 e tamanho original.
3. O Worker entrega `atualizacoes/manifest.json` sem cache.
4. O launcher lê o manifest, compara com os arquivos locais, baixa/extrai/substitui quando necessário.

## Comandos

Na pasta raiz do projeto:

```bash
node Arquivos-subir/scripts/upload/upload-atualizacoes.js
```

Opcionalmente, você pode informar pasta e prefixo:

```bash
node Arquivos-subir/scripts/upload/upload-atualizacoes.js "D:/caminho/minha-pasta" "atualizacoes"
```

## Variáveis necessárias (`Arquivos-subir/.env`)

- `R2_ACCOUNT_ID`
- `R2_ACCESS_KEY_ID`
- `R2_SECRET_ACCESS_KEY`
- `R2_BUCKET_NAME` (default: `aegisfiles`)
- `R2_WORKER_DOMAIN` (ex.: `https://downloads.l2aegis.workers.dev`)

## URL no launcher

Configure no `launcher-electron/.env`:

```env
VITE_UPDATE_URL=https://downloads.l2aegis.workers.dev/atualizacoes
```

Com isso, o launcher buscará:

- `https://downloads.l2aegis.workers.dev/atualizacoes/manifest.json`
- e os zips listados no manifest.
