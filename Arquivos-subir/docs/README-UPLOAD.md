# Upload de Arquivos L2 Aegis para Cloudflare R2

Este guia explica como fazer upload dos arquivos do cliente L2 Aegis para o Cloudflare R2 (conta **aegisfiles**) e configurar o sistema de atualização.

## 📋 Pré-requisitos

1. **Credenciais do Cloudflare R2**:
   - Acesse: Cloudflare Dashboard > R2 > Manage R2 API Tokens
   - Crie um token com permissões de leitura e escrita

2. **Configuração do .env**:
   O arquivo `.env` já existe na pasta `Arquivos-subir/`. Verifique se contém todas as variáveis necessárias:
   ```env
   R2_ACCOUNT_ID=seu_account_id
   R2_BUCKET_NAME=aegisfiles
   R2_ACCESS_KEY_ID=seu_access_key
   R2_SECRET_ACCESS_KEY=seu_secret_key
   R2_WORKER_DOMAIN=https://seu-worker.workers.dev
   ```
   
   **Importante**: Adicione a variável `R2_WORKER_DOMAIN` se ainda não estiver presente. Ela é usada para gerar URLs permanentes no UpdateInfo.xml.

## 🚀 Passo a Passo

### 0. Fluxo novo (pasta `atualizacoes/` para o launcher)

Se você já está usando a pasta `atualizacoes/` na raiz do projeto, execute:

```bash
node Arquivos-subir/scripts/upload/upload-atualizacoes.js
```

Esse comando envia todos os arquivos para `atualizacoes/` no R2, gera `atualizacoes/manifest.json` e prepara o launcher para comparar local x remoto.

### 1. Fazer Upload dos Arquivos

Execute o script para fazer upload de todos os arquivos da pasta `l2aegisClient` (ou sua pasta de cliente):

```bash
cd Arquivos-subir
node upload-client.js ./l2aegisClient PATCH
```

Este comando irá:
- Escanear todos os arquivos na pasta `l2aegisClient`
- Fazer upload para o R2 com prefixo `PATCH/`
- Mostrar progresso e estatísticas

**Nota**: Este processo pode demorar bastante dependendo do tamanho dos arquivos.

### 2. Gerar UpdateInfo.xml

Após o upload, gere o arquivo `UpdateInfo.xml` com os hashes CRC32:

```bash
node generate-updateinfo.js PATCH/ ./l2aegisClient
```

Este comando irá:
- Listar todos os arquivos no R2 com prefixo `PATCH/`
- Calcular hashes CRC32 dos arquivos locais
- Gerar o arquivo `UpdateInfo.xml` no formato esperado pelos launchers
- Fazer upload automático do `UpdateInfo.xml` para o R2

**Importante**: Forneça o caminho local (`./l2aegisClient`) para calcular os hashes corretos!

### 3. Configurar o Worker

1. Acesse o Cloudflare Dashboard > Workers & Pages
2. Crie um novo Worker ou edite o existente
3. Cole o código do arquivo `worker-r2-update.js`
4. Configure o binding do R2:
   - Vá em Settings > Variables
   - Adicione uma variável de ambiente chamada `R2_BUCKET`
   - Selecione seu bucket R2

### 4. Configurar o Launcher Electron

Atualize a variável de ambiente no launcher-electron:

**Opção 1: Arquivo .env**
Crie um arquivo `.env` na pasta `launcher-electron/`:
```env
VITE_UPDATE_URL=https://seu-worker.workers.dev/update
```

**Opção 2: Variável de ambiente do sistema**
```bash
export VITE_UPDATE_URL=https://seu-worker.workers.dev/update
```

**Opção 3: Editar código diretamente**
Edite `launcher-electron/src/components/GameInstallation.tsx`:
```typescript
const updateUrl = 'https://seu-worker.workers.dev/update';
```

## 📁 Estrutura de Arquivos no R2

Após o upload, a estrutura no R2 será:
```
PATCH/
├── Animations/
│   ├── arquivo1.zip
│   └── arquivo2.zip
├── L2text/
│   └── ...
├── Maps/
│   └── ...
└── ...
UpdateInfo.xml (na raiz)
```

O Worker mapeia automaticamente:
- `https://worker.dev/update/Animations/arquivo.zip` → `PATCH/Animations/arquivo.zip` no R2
- `https://worker.dev/UpdateInfo.xml` → `UpdateInfo.xml` no R2

## 🔍 Verificação

Para verificar se tudo está funcionando:

1. **Verificar arquivos no R2**:
   ```bash
   node verificar-r2-files.js PATCH/
   ```

2. **Testar URL do UpdateInfo.xml**:
   Acesse: `https://seu-worker.workers.dev/UpdateInfo.xml`
   Deve retornar o XML com a lista de arquivos

3. **Testar download de arquivo**:
   Acesse: `https://seu-worker.workers.dev/update/Animations/arquivo.zip`
   Deve fazer download do arquivo

## ⚠️ Notas Importantes

1. **Hashes CRC32**: Os hashes devem ser calculados dos arquivos locais ANTES do upload para garantir integridade
2. **Formato ZIP**: Os arquivos já devem estar em formato ZIP na pasta `l2aegisClient` (ou sua pasta de cliente)
3. **Paths**: O XML usa paths com `\` (Windows) mas o Worker converte para `/` automaticamente
4. **Cache**: O Worker usa cache de 1 hora. Para forçar atualização, limpe o cache do Cloudflare

## 🐛 Troubleshooting

### Erro: "Bucket não encontrado"
- Verifique se o nome do bucket está correto no `.env`
- Verifique se as credenciais têm permissão para acessar o bucket

### Erro: "Arquivo não encontrado" no Worker
- Verifique se o arquivo foi enviado para o R2
- Verifique se o path no R2 corresponde ao path no XML
- Lembre-se que o Worker mapeia `update/` para `PATCH/`

### Hashes incorretos
- Certifique-se de fornecer o caminho local correto ao gerar o UpdateInfo.xml
- Os arquivos locais devem ser idênticos aos arquivos no R2

## 📚 Scripts Disponíveis

- `upload-client.js` - Upload de todos os arquivos da pasta l2aegisClient (ou sua pasta de cliente)
- `generate-updateinfo.js` - Gera UpdateInfo.xml com hashes CRC32
- `upload.js` - Upload de um arquivo único
- `upload-multiple.js` - Upload de múltiplos arquivos de uma pasta
- `verificar-r2-files.js` - Lista arquivos no R2
- `generate-manifest.js` - Gera manifest JSON dos arquivos

