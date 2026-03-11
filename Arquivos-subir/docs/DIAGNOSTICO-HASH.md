# 🔍 Diagnóstico: Hash não corresponde

## Problema identificado

O arquivo `l2.ini` está sendo extraído, mas o hash não corresponde:
- **Hash esperado:** `e10ce0ae`
- **Hash obtido:** `726c51f0`
- **Tamanho esperado:** `4272` bytes
- **Tamanho obtido:** `4400` bytes

## Possíveis causas

### 1. Worker não foi deployado com código atualizado
- O Worker pode estar usando código antigo (sem extração de ZIP)
- **Solução:** Fazer deploy do Worker atualizado

### 2. Cache do Worker está servindo versão antiga
- O cache de 1 hora pode estar servindo XML antigo
- **Solução:** Limpar cache ou aguardar 1 hora

### 3. Arquivo no R2 está diferente do esperado
- O arquivo `l2.ini.zip` no R2 pode ter conteúdo diferente
- O hash no UpdateInfo.xml estático pode estar desatualizado
- **Solução:** Verificar arquivo no R2 e atualizar se necessário

### 4. Worker está usando UpdateInfo.xml estático (fallback)
- Se a geração dinâmica falhar, o Worker usa o XML estático
- O XML estático pode ter hash diferente do arquivo real
- **Solução:** Verificar logs do Worker

## Como diagnosticar

### 1. Verificar logs do Worker

Acesse Cloudflare Dashboard → Workers → Seu Worker → Logs

Procure por:
- `[UpdateInfo] Gerando UpdateInfo.xml dinamicamente...` - Confirma que está gerando
- `[UpdateInfo] Arquivo é ZIP, extraindo conteúdo...` - Confirma que está extraindo
- `[ExtractZip]` - Logs de extração
- `[UpdateInfo] Hash calculado:` - Hash calculado pelo Worker

### 2. Testar URL diretamente

Acesse no navegador:
```
https://downloads.l2aegis.workers.dev/update/UpdateInfo.xml
```

Verifique:
- Se o XML contém os hashes corretos
- Se o hash de `l2.ini` é `e10ce0ae` ou `726c51f0`

### 3. Verificar arquivo no R2

1. Acesse Cloudflare Dashboard → R2 → Seu bucket
2. Navegue até `update/system_en/l2.ini.zip`
3. Baixe o arquivo
4. Extraia manualmente
5. Calcule o hash do arquivo extraído
6. Compare com o hash esperado

## Soluções

### Solução 1: Limpar cache do Worker

1. Cloudflare Dashboard → Workers → Seu Worker
2. Vá em **Settings** → **Variables**
3. Procure por configurações de cache
4. Ou simplesmente aguarde 1 hora para o cache expirar

### Solução 2: Forçar regeneração

Adicione um parâmetro de query para forçar regeneração:
```
https://downloads.l2aegis.workers.dev/update/UpdateInfo.xml?nocache=1
```

E modifique o Worker para ignorar cache quando `nocache=1` estiver presente.

### Solução 3: Verificar arquivo no R2

1. Baixe `l2.ini.zip` do R2
2. Extraia manualmente
3. Calcule hash do arquivo extraído
4. Se o hash for `726c51f0`, o arquivo no R2 está diferente
5. Se o hash for `e10ce0ae`, o problema está na extração do Worker

### Solução 4: Usar UpdateInfo.xml estático temporariamente

Se o Worker não estiver funcionando, você pode:
1. Gerar UpdateInfo.xml localmente usando `generate-updateinfo.js`
2. Fazer upload para R2
3. O Worker usará como fallback

## Próximos passos

1. **Verificar logs do Worker** - Veja se está gerando dinamicamente
2. **Testar URL diretamente** - Veja qual hash está sendo retornado
3. **Verificar arquivo no R2** - Confirme se o arquivo está correto
4. **Fazer deploy do Worker** - Se ainda não fez, faça agora

## Logs esperados no Worker

Se o Worker estiver funcionando corretamente, você deve ver:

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
[ExtractZip] Arquivo comprimido (deflated), descomprimindo...
[ExtractZip] Dados descomprimidos: 4272 bytes
[ExtractZip] Extração concluída: 4272 bytes
[UpdateInfo] Arquivo extraído: 4272 bytes
[UpdateInfo] Calculando hash do conteúdo extraído...
[UpdateInfo] Hash calculado: e10ce0ae, Tamanho: 4272 bytes
```

Se você não ver esses logs, o Worker não está sendo usado ou há um erro.

