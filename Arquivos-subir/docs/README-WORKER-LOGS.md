# Worker Cloudflare com Suporte a Logs R2

Este worker foi atualizado para suportar o serviço de logs e backups armazenados no R2.

## 📋 Estrutura de Arquivos no R2

O worker agora suporta a seguinte estrutura:

```
Backup/
├── authbackup/
│   └── MM-yyyy/                    (mês atual, ex: 12-2025)
│       ├── DD-MM-yyyy/              (data do dia, ex: 03-12-2025)
│       │   ├── backup/
│       │   │   └── arquivo.zip
│       │   └── logs/
│       │       └── arquivo.log
│       └── ...
└── gamebackup/
    └── MM-yyyy/                     (mês atual)
        ├── DD-MM-yyyy/              (data do dia)
        │   ├── backup/
        │   │   └── arquivo.zip
        │   └── logs/
        │       └── arquivo.log
        └── ...
```

## 🚀 Como Usar o Worker

### 1. Copiar o Código do Worker

O arquivo `worker-with-logs.js` contém o código completo do worker atualizado. Copie e cole no Cloudflare Dashboard:

1. Acesse [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. Vá em **Workers & Pages**
3. Selecione seu worker (ou crie um novo)
4. Cole o conteúdo de `worker-with-logs.js`
5. Clique em **Save and Deploy**

### 2. Configurar Binding R2

Certifique-se de que o binding `R2_BUCKET` está configurado:

1. No worker, vá em **Settings** > **Variables**
2. Em **R2 Bucket Bindings**, adicione:
   - **Variable name**: `R2_BUCKET`
   - **Bucket**: `aegisfiles` (ou o nome do seu bucket)

### 3. Configurar Domínio Personalizado (Opcional)

Para usar um domínio personalizado (recomendado):

1. No worker, vá em **Settings** > **Triggers**
2. Em **Custom Domains**, adicione seu domínio (ex: `downloads.l2aegis.com`)

## 📝 URLs de Acesso

Após configurar, os logs podem ser acessados via:

- **Via Worker**: `https://downloads.l2aegis.workers.dev/Backup/authbackup/12-2025/03-12-2025/logs/java.log`
- **Via Domínio Personalizado**: `https://downloads.l2aegis.com/Backup/authbackup/12-2025/03-12-2025/logs/java.log`

## 🔧 Configuração do Firebase Functions

O handler `getLogs.js` foi atualizado para buscar logs diretamente do R2. Você precisa configurar os secrets:

### 1. Instalar Dependência

```bash
cd functions
npm install @aws-sdk/client-s3
```

### 2. Configurar Secrets no Firebase

```bash
# Configurar secrets do R2
firebase functions:secrets:set R2_ACCOUNT_ID
firebase functions:secrets:set R2_BUCKET_NAME
firebase functions:secrets:set R2_ACCESS_KEY_ID
firebase functions:secrets:set R2_SECRET_ACCESS_KEY
```

Quando solicitado, informe os valores:
- **R2_ACCOUNT_ID**: `bb606f3821d5098625f7b5c5bbd5c7b7` (ou seu Account ID)
- **R2_BUCKET_NAME**: `aegisfiles` (ou o nome do seu bucket)
- **R2_ACCESS_KEY_ID**: Sua Access Key ID do R2
- **R2_SECRET_ACCESS_KEY**: Sua Secret Access Key do R2

### 3. Fazer Deploy

```bash
firebase deploy --only functions
```

## ✅ Funcionalidades Implementadas

### Worker
- ✅ Serve arquivos de log diretamente do R2
- ✅ Cache otimizado para logs (1 hora)
- ✅ Content-Type correto para arquivos .log (text/plain)
- ✅ Suporte a Range requests (downloads resumíveis)
- ✅ CORS configurado

### Firebase Functions
- ✅ Lista logs do R2 por servidor (authserver/gameserver)
- ✅ Busca logs por tipo e data
- ✅ Retorna conteúdo dos logs formatado
- ✅ Compatível com a estrutura existente do frontend

## 🔍 Estrutura de Dados Esperada

O handler espera que os arquivos de log sigam um destes padrões:

1. **Com data no nome**: `tipo.DD-MM-YYYY.log` (ex: `chat.03-12-2025.log`)
2. **Sem data no nome**: `tipo.log` (ex: `java.log`) - a data é extraída do caminho

O caminho completo no R2 deve ser:
- `Backup/authbackup/MM-yyyy/DD-MM-yyyy/logs/arquivo.log`
- `Backup/gamebackup/MM-yyyy/DD-MM-yyyy/logs/arquivo.log`

## 🧪 Testando

### Testar Worker

```bash
# Testar acesso a um log específico
curl https://downloads.l2aegis.workers.dev/Backup/authbackup/12-2025/03-12-2025/logs/java.log
```

### Testar API do Firebase

```bash
# Listar logs disponíveis
curl https://seu-projeto.cloudfunctions.net/api/admin/logs?server=gameserver \
  -H "Authorization: Bearer SEU_TOKEN"

# Buscar conteúdo de um log específico
curl "https://seu-projeto.cloudfunctions.net/api/admin/logs?server=gameserver&logType=chat&date=03-12-2025" \
  -H "Authorization: Bearer SEU_TOKEN"
```

## 📚 Notas Importantes

1. **Cache**: Os logs são cacheados por 1 hora no Edge da Cloudflare
2. **Autenticação**: A API do Firebase requer autenticação (token JWT)
3. **Limites**: O R2 tem limites de requisições, mas o plano gratuito é generoso
4. **Estrutura**: Certifique-se de que os arquivos estão sendo enviados na estrutura correta pelo script PowerShell

## 🐛 Troubleshooting

### Erro: "Arquivo não encontrado"
- Verifique se o caminho no R2 está correto
- Confirme que o arquivo foi enviado com sucesso pelo script PowerShell

### Erro: "Erro ao acessar logs no R2"
- Verifique se os secrets do R2 estão configurados corretamente
- Confirme que as credenciais têm permissão de leitura no bucket

### Erro: "Servidor inválido"
- Use apenas `authserver` ou `gameserver` como parâmetro

## 📞 Suporte

Se encontrar problemas, verifique:
1. Logs do Cloudflare Worker (Dashboard > Workers > Seu Worker > Logs)
2. Logs do Firebase Functions (Firebase Console > Functions > Logs)
3. Estrutura dos arquivos no R2 (Cloudflare Dashboard > R2 > Seu Bucket)

