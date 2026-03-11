# 📋 Instruções: UpdateInfo.xml Dinâmico

## ✅ O que foi implementado

O Worker agora **gera automaticamente** o `UpdateInfo.xml` quando o launcher solicita. Você **não precisa mais** gerar ou fazer upload do XML manualmente!

## 🚀 Como funciona agora

### Antes (Sistema Antigo):

1. ✅ Fazer upload dos arquivos para R2
2. ❌ Executar `node generate-updateinfo.js` (manual)
3. ❌ Fazer upload do UpdateInfo.xml gerado (manual)
4. ⏱️ **Tempo: ~10-15 minutos por atualização**

### Agora (Sistema Novo):

1. ✅ Fazer upload dos arquivos para R2
2. ✅ **Pronto!** (Worker gera automaticamente)
3. ⏱️ **Tempo: ~2 minutos por atualização**

## 📝 O que você precisa fazer

### 1. Fazer upload dos arquivos

Use o script existente `upload-updates.js`:

```bash
cd Arquivos-subir
node upload-updates.js ./update
```

Ou faça upload manual via interface do Cloudflare R2.

**Importante:** Os arquivos devem estar na pasta `update/` no R2.

### 2. Deploy do Worker atualizado

Após eu fazer as modificações, você precisa fazer deploy do Worker:

1. Acesse o [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Vá em **Workers & Pages**
3. Selecione seu Worker (ex: `downloads-worker`)
4. Clique em **Edit code**
5. Cole o código atualizado de `worker-optimized.js`
6. Clique em **Save and deploy**

### 3. Testar

Após o deploy, teste acessando:

```
https://downloads.l2aegis.workers.dev/update/UpdateInfo.xml
```

Você deve ver o XML gerado automaticamente com todos os arquivos em `update/`.

## 🔄 Fluxo completo

```
1. Você faz upload → R2 (pasta update/)
   ├── system_en/l2.ini.zip
   ├── system_en/EtcItemgrp.dat.zip
   └── SysTextures/L2EssenceCommunity.utx.zip

2. Launcher solicita → GET /update/UpdateInfo.xml

3. Worker gera automaticamente:
   ├── Lista arquivos do R2 em update/
   ├── Calcula hash CRC32 de cada arquivo
   ├── Gera XML com estrutura de pastas
   └── Retorna XML (cacheado por 1 hora)

4. Launcher compara e atualiza:
   ├── Compara hash local vs servidor
   └── Baixa e atualiza arquivos diferentes
```

## ⚙️ Configurações importantes

### Cache

- O UpdateInfo.xml é cacheado por **1 hora**
- Se você fizer upload às 10h, próxima geração só às 11h
- Entre 10h-11h, todas as requisições usam cache (instantâneo)

### Arquivos compactados

- **Recomendado:** Manter arquivos compactados (`.zip`)
- O Worker calcula o hash do arquivo ZIP (não precisa descompactar)
- Economiza banda e armazenamento

### Estrutura de pastas

Os arquivos devem estar organizados assim no R2:

```
R2 Bucket (aegisfiles)
└── update/
    ├── system_en/
    │   ├── l2.ini.zip
    │   ├── EtcItemgrp.dat.zip
    │   └── ...
    └── SysTextures/
        └── L2EssenceCommunity.utx.zip
```

## 🐛 Troubleshooting

### UpdateInfo.xml não está sendo gerado

1. **Verifique se há arquivos em `update/` no R2:**

   - Acesse Cloudflare Dashboard → R2 → Seu bucket
   - Verifique se há arquivos na pasta `update/`

2. **Verifique os logs do Worker:**

   - Cloudflare Dashboard → Workers → Seu Worker → Logs
   - Procure por mensagens `[UpdateInfo]`

3. **Teste manualmente:**
   - Acesse: `https://seu-worker.workers.dev/update/UpdateInfo.xml`
   - Se retornar erro, verifique os logs

### Hash não corresponde

Se o launcher reportar que o hash não corresponde:

1. **Verifique se o arquivo no R2 está correto:**

   - O Worker calcula o hash do arquivo ZIP no R2
   - Se o arquivo foi corrompido no upload, o hash será diferente

2. **Verifique se o arquivo local está correto:**
   - O launcher calcula o hash do arquivo local
   - Se o arquivo local foi modificado, o hash será diferente

### Worker está lento

Se a primeira requisição estiver demorando:

1. **Normal:** A primeira geração pode demorar alguns segundos (calcula hashes)
2. **Cache:** Próximas requisições serão instantâneas (cache de 1 hora)
3. **Otimização:** Se tiver muitos arquivos, considere aumentar o cache para 2-4 horas

## 💰 Custos

### Plano Gratuito do Cloudflare Workers:

- ✅ 100.000 requisições/dia grátis
- ✅ 10ms CPU time por requisição (suficiente)
- ✅ Cache ilimitado
- ✅ Sem custo de egress (bandwidth) com domínio personalizado

### Cenário Realista:

- 1.000 usuários verificando atualizações/dia
- Cada verificação = 1 requisição ao UpdateInfo.xml
- Total: 1.000 requisições/dia (bem abaixo de 100.000)

**Custo: R$ 0,00** ✅

## 📊 Monitoramento

### Verificar uso do Worker:

1. Cloudflare Dashboard → Workers → Seu Worker
2. Aba **Analytics**
3. Veja requisições, erros, tempo de resposta

### Logs em tempo real:

1. Cloudflare Dashboard → Workers → Seu Worker
2. Aba **Logs**
3. Filtre por `[UpdateInfo]` para ver apenas logs de geração

## 🔄 Migração do sistema antigo

### Se você ainda tem UpdateInfo.xml estático no R2:

**Não precisa fazer nada!** O Worker tem fallback:

1. Primeiro tenta gerar dinamicamente
2. Se falhar, tenta buscar UpdateInfo.xml estático do R2
3. Se não encontrar, retorna erro

**Recomendação:** Deixe o UpdateInfo.xml estático no R2 como backup, mas o Worker sempre tentará gerar dinamicamente primeiro.

## ✅ Checklist de implementação

- [ ] Deploy do Worker atualizado
- [ ] Testar acesso a `/update/UpdateInfo.xml`
- [ ] Verificar se XML está sendo gerado corretamente
- [ ] Testar no launcher (verificar atualizações)
- [ ] Monitorar logs por alguns dias
- [ ] (Opcional) Remover UpdateInfo.xml estático do R2 após confirmar que está funcionando

## 🎉 Pronto!

Agora você só precisa fazer upload dos arquivos. O Worker cuida do resto automaticamente!

---

**Dúvidas?** Verifique os logs do Worker ou entre em contato.
