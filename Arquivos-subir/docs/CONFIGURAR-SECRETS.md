# 🔐 Configurar Secrets do R2 no Firebase

## ✅ Secrets já configurados:
- ✅ `R2_ACCOUNT_ID` = `bb606f3821d5098625f7b5c5bbd5c7b7`
- ✅ `R2_BUCKET_NAME` = `aegisfiles`

## 📝 Secrets que precisam ser configurados:

Você precisa configurar manualmente os seguintes secrets:

### 1. R2_ACCESS_KEY_ID

Execute no terminal (na raiz do projeto):

```bash
firebase functions:secrets:set R2_ACCESS_KEY_ID
```

Quando solicitado, cole o valor de `R2_ACCESS_KEY_ID` do seu arquivo `.env` em `Arquivos-subir/.env`

### 2. R2_SECRET_ACCESS_KEY

Execute no terminal (na raiz do projeto):

```bash
firebase functions:secrets:set R2_SECRET_ACCESS_KEY
```

Quando solicitado, cole o valor de `R2_SECRET_ACCESS_KEY` do seu arquivo `.env` em `Arquivos-subir/.env`

## 🚀 Alternativa: Configurar via Script

Se preferir, você pode editar o arquivo `configurar-secrets-firebase.bat` e adicionar os valores diretamente, depois executar:

```bash
# Windows
.\Arquivos-subir\configurar-secrets-firebase.bat
```

## ✅ Verificar Secrets Configurados

Para verificar se todos os secrets estão configurados:

```bash
firebase functions:secrets:access R2_ACCOUNT_ID
firebase functions:secrets:access R2_BUCKET_NAME
firebase functions:secrets:access R2_ACCESS_KEY_ID
firebase functions:secrets:access R2_SECRET_ACCESS_KEY
```

## 📦 Próximo Passo: Deploy

Após configurar todos os secrets, faça o deploy:

```bash
firebase deploy --only functions
```

## 🔍 Onde encontrar as credenciais?

As credenciais estão no arquivo `Arquivos-subir/.env`:
- `R2_ACCESS_KEY_ID=...`
- `R2_SECRET_ACCESS_KEY=...`

**Importante**: Não compartilhe essas credenciais publicamente!

