# 📤 Upload do l2.ini.zip Corrigido

## ⚠️ PROBLEMA IDENTIFICADO

O ZIP no R2 ainda contém o arquivo antigo (4400 bytes, hash `726c51f0`), mas você já criou o ZIP correto localmente (4272 bytes, hash `e10ce0ae`).

## ✅ ZIP Local Criado

O arquivo `Arquivos-subir/update/system_en/l2.ini.zip` foi recriado com sucesso e contém:
- Hash: `e10ce0ae` ✅
- Tamanho: `4272 bytes` ✅

## 📤 Fazer Upload para o R2

### Opção 1: Usar o Script de Upload

```bash
cd Arquivos-subir
node upload-updates.js
```

Este script vai fazer upload de todos os arquivos em `update/`, incluindo o novo `l2.ini.zip`.

### Opção 2: Upload Manual via Cloudflare Dashboard

1. Acesse Cloudflare Dashboard → R2 → Seu bucket
2. Navegue até `update/system_en/`
3. Delete o arquivo `l2.ini.zip` antigo
4. Faça upload do novo arquivo: `Arquivos-subir/update/system_en/l2.ini.zip`

### Opção 3: Upload Apenas do l2.ini.zip

Se quiser fazer upload apenas deste arquivo, você pode usar o script AWS CLI ou criar um script simples.

## 🔄 Após o Upload

1. **Limpar cache do Worker:**
   ```
   https://downloads.l2aegis.workers.dev/update/UpdateInfo.xml?nocache=1
   ```

2. **Verificar se o XML está correto:**
   - O hash de `l2.ini` deve ser `e10ce0ae`
   - O tamanho deve ser `4272`

3. **Testar no launcher:**
   - Feche e abra o launcher novamente (para limpar cache)
   - Execute "Verificar Atualizações"
   - O hash deve corresponder agora

## 🔍 Verificação

Após o upload, você pode verificar:

1. **Baixar o ZIP do R2:**
   ```
   https://downloads.l2aegis.workers.dev/update/system_en/l2.ini.zip
   ```

2. **Extrair e verificar:**
   - O arquivo extraído deve ter 4272 bytes
   - O hash deve ser `e10ce0ae`

## ⚠️ IMPORTANTE

O problema atual é que o ZIP no R2 está desatualizado. Após fazer o upload do novo ZIP, o problema será resolvido.

