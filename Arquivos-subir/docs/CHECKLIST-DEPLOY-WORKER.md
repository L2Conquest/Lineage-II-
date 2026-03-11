# ✅ Checklist: Deploy do Worker com Extração de ZIP

## ⚠️ IMPORTANTE

O problema do hash não corresponder indica que o Worker pode não estar usando o código atualizado com extração de ZIP.

## 📋 Checklist de Deploy

### 1. Verificar se o Worker foi deployado

- [ ] Acesse Cloudflare Dashboard → Workers & Pages
- [ ] Selecione seu Worker
- [ ] Vá em **Deployments** → Verifique a data do último deploy
- [ ] Se o deploy foi antes das mudanças, precisa fazer novo deploy

### 2. Fazer deploy do Worker atualizado

1. **Acesse o código do Worker:**
   - Cloudflare Dashboard → Workers & Pages → Seu Worker
   - Clique em **Edit code**

2. **Copie o código atualizado:**
   - Abra `Arquivos-subir/worker-optimized.js`
   - **Selecione TODO o conteúdo** (Ctrl+A)
   - **Copie** (Ctrl+C)

3. **Cole no editor do Cloudflare:**
   - Cole no editor do Worker
   - **Salve** (Ctrl+S ou botão Save)

4. **Deploy:**
   - Clique em **Save and deploy**
   - Aguarde confirmação

### 3. Limpar cache (importante!)

Após o deploy, limpe o cache:

**Opção A: Aguardar 1 hora**
- O cache expira automaticamente após 1 hora

**Opção B: Forçar regeneração**
- Acesse: `https://downloads.l2aegis.workers.dev/update/UpdateInfo.xml?nocache=1`
- Isso força a regeneração ignorando o cache

**Opção C: Limpar cache manualmente**
- Cloudflare Dashboard → Workers → Seu Worker → Settings
- Procure por opções de cache (pode não estar disponível)

### 4. Verificar se está funcionando

1. **Acesse a URL com nocache:**
   ```
   https://downloads.l2aegis.workers.dev/update/UpdateInfo.xml?nocache=1
   ```

2. **Verifique os logs do Worker:**
   - Cloudflare Dashboard → Workers → Seu Worker → Logs
   - Procure por `[UpdateInfo]` e `[ExtractZip]`
   - Deve ver logs de extração de ZIP

3. **Verifique o XML retornado:**
   - Abra a URL no navegador
   - Procure por `l2.ini` no XML
   - Verifique se o hash é `e10ce0ae` ou `726c51f0`

### 5. Testar no launcher

Após confirmar que o Worker está gerando corretamente:

1. **Limpe o cache do launcher** (se houver)
2. **Teste novamente** "Verificar Atualizações"
3. **Verifique os logs** do launcher

## 🔍 Como saber se o Worker está funcionando

### Logs esperados no Worker:

```
[UpdateInfo] Gerando UpdateInfo.xml dinamicamente...
[UpdateInfo] Listando arquivos em update/...
[UpdateInfo] Encontrados 11 arquivos
[UpdateInfo] Calculando hashes CRC32...
[UpdateInfo] Processando arquivo 1/11: update/system_en/l2.ini.zip
[UpdateInfo] Arquivo encontrado no R2: update/system_en/l2.ini.zip (XXXX bytes)
[UpdateInfo] É ZIP: true
[UpdateInfo] Arquivo é ZIP, extraindo conteúdo para calcular hash...
[UpdateInfo] ZIP lido: XXXX bytes
[ExtractZip] Iniciando extração do ZIP (XXXX bytes)
[ExtractZip] Compression method: 8 (0=stored, 8=deflated)
[ExtractZip] File name: l2.ini
[ExtractZip] Arquivo comprimido (deflated), descomprimindo...
[ExtractZip] Dados descomprimidos: 4272 bytes
[ExtractZip] Extração concluída: 4272 bytes (dados: 4272 bytes)
[UpdateInfo] Arquivo extraído: 4272 bytes (dados: 4272 bytes)
[UpdateInfo] Calculando hash do conteúdo extraído...
[UpdateInfo] Hash calculado: e10ce0ae, Tamanho: 4272 bytes
```

### Se você NÃO ver esses logs:

- ❌ Worker não foi deployado com código atualizado
- ❌ Worker está usando cache antigo
- ❌ Worker está usando UpdateInfo.xml estático (fallback)

## 🐛 Problemas comuns

### "Não vejo logs de extração"

**Causa:** Worker não foi deployado ou está usando cache

**Solução:**
1. Fazer deploy do Worker atualizado
2. Acessar com `?nocache=1`
3. Verificar logs novamente

### "Hash ainda não corresponde"

**Causa:** Arquivo no R2 está diferente do esperado

**Solução:**
1. Baixar `l2.ini.zip` do R2
2. Extrair manualmente
3. Calcular hash do arquivo extraído
4. Se for `726c51f0`, o arquivo no R2 está diferente
5. Se for `e10ce0ae`, problema está na extração do Worker

### "Worker está lento"

**Causa:** Primeira geração calcula hashes de todos os arquivos

**Solução:**
- Normal na primeira vez
- Próximas requisições são instantâneas (cache)
- Se tiver muitos arquivos, pode demorar 10-30 segundos

## ✅ Próximos passos

1. **Fazer deploy do Worker atualizado** (se ainda não fez)
2. **Acessar com `?nocache=1`** para forçar regeneração
3. **Verificar logs do Worker** para confirmar extração
4. **Testar no launcher** novamente

Se após o deploy o problema persistir, verifique o arquivo no R2 diretamente.

