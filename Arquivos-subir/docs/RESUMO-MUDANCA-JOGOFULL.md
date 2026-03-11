# 📋 Resumo das Mudanças: PATCH/ → jogofull/

## ✅ Alterações Realizadas

### 1. Renomeação de Arquivos
- ✅ `Arquivos-subir/arquivos-update/UpdateInfo.xml` → `jogofull.xml`
- ✅ Arquivo renomeado localmente

### 2. Manifest (launcher-electron)
- ✅ `launcher-electron/src/data/manifest-all.json`
  - Prefix alterado: `"PATCH/"` → `"jogofull/"`
  - URLs continuam apontando para `update/` (worker mapeia para `jogofull/`)

### 3. Worker (Cloudflare)
- ✅ `Arquivos-subir/worker-r2-unified.js`
  - Mapeamento alterado: `update/` → `jogofull/` (em vez de `PATCH/`)
  - Suporte para `jogofull.xml` na raiz do R2
  - Mantém compatibilidade com `UpdateInfo.xml` para atualizações

### 4. Scripts de Upload
- ✅ `Arquivos-subir/upload-jogofull.js` (NOVO)
  - Script para fazer upload do `jogofull.xml` para o R2
  - Upload para: `jogofull.xml` (raiz do R2)
  
- ✅ `Arquivos-subir/upload-updates.js` (EXISTENTE)
  - Já faz upload dos arquivos de `update/` para o R2
  - Upload para: `update/UpdateInfo.xml` e arquivos em `update/`

### 5. Scripts de Fix/Generate
- ✅ `Arquivos-subir/generate-manifest.js`
  - Atualizado para usar `jogofull/` em vez de `PATCH/`
  
- ✅ `Arquivos-subir/fix-manifest-structure.js`
  - Atualizado para remover prefixo `jogofull/` das keys
  
- ✅ `Arquivos-subir/fix-manifest-urls.js`
  - Atualizado para mapear `jogofull/` para `update/` nas URLs

## 📁 Estrutura no R2 (Após Mudanças)

```
aegisfiles/
├── jogofull/                    # Jogo completo (renomeado de PATCH/)
│   ├── Animations/
│   ├── L2text/
│   ├── Maps/
│   └── ...
├── jogofull.xml                 # UpdateInfo.xml do jogo completo (NOVO)
├── update/                      # Atualizações
│   ├── system_en/
│   ├── SysTextures/
│   └── UpdateInfo.xml           # UpdateInfo.xml de atualizações
└── launcher/                    # Arquivos do launcher
```

## 🔗 URLs de Acesso

### Jogo Completo:
- **jogofull.xml**: `https://downloads.l2aegis.workers.dev/jogofull.xml`
- **Arquivos**: `https://downloads.l2aegis.workers.dev/update/Animations/arquivo.zip`
  - Worker mapeia `update/` → `jogofull/` no R2

### Atualizações:
- **UpdateInfo.xml**: `https://downloads.l2aegis.workers.dev/update/UpdateInfo.xml`
- **Arquivos**: `https://downloads.l2aegis.workers.dev/update/system_en/l2.ini.zip`

## 🚀 Próximos Passos

### 1. Renomear Pasta no R2
⚠️ **IMPORTANTE**: Você precisa renomear a pasta `PATCH/` para `jogofull/` no R2.

**Opção A - Script Automático (RECOMENDADO):**
```bash
cd Arquivos-subir
node rename-patch-to-jogofull.js --confirm
```

**Opção B - Manual:**
- Acesse o Cloudflare Dashboard
- Vá em R2 > aegisfiles bucket
- Renomeie a pasta `PATCH/` para `jogofull/`

### 2. Fazer Upload do jogofull.xml
```bash
cd Arquivos-subir
node upload-jogofull.js
```

### 3. Fazer Upload dos Arquivos de Update
```bash
cd Arquivos-subir
node upload-updates.js
```

### 4. Atualizar Worker no Cloudflare
1. Acesse: https://dash.cloudflare.com
2. Vá em **Workers & Pages** > **downloads**
3. Clique em **Edit code**
4. Cole o conteúdo de `Arquivos-subir/worker-r2-unified.js`
5. Clique em **Save and deploy**

## 📝 Notas Importantes

- O launcher usa `manifest-all.json` para instalação completa (não usa UpdateInfo.xml/jogofull.xml)
- O `jogofull.xml` está disponível caso seja necessário no futuro
- O worker mantém compatibilidade com `UpdateInfo.xml` para atualizações
- As URLs no manifest continuam usando `update/` (o worker faz o mapeamento interno)

## ✅ Verificação

Após fazer as mudanças, verifique:

1. ✅ `jogofull.xml` acessível: `https://downloads.l2aegis.workers.dev/jogofull.xml`
2. ✅ Arquivos do jogo acessíveis: `https://downloads.l2aegis.workers.dev/update/Animations/...`
3. ✅ `UpdateInfo.xml` de atualizações: `https://downloads.l2aegis.workers.dev/update/UpdateInfo.xml`
4. ✅ Launcher consegue baixar jogo completo usando manifest-all.json
5. ✅ Launcher consegue baixar atualizações usando UpdateInfo.xml

