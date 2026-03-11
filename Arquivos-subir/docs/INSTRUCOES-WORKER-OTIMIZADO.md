# 🚀 Instruções: Criar Worker Otimizado no Cloudflare

## 📋 Pré-requisitos

- ✅ Conta no Cloudflare
- ✅ Domínio `l2aegis.com` já configurado na Cloudflare
- ✅ Bucket R2 `aegisfiles` criado
- ✅ Arquivos já enviados para o R2

## 🎯 Passo a Passo

### 1. Criar o Worker

1. Acesse: https://dash.cloudflare.com
2. Vá em **Workers & Pages** (no menu lateral)
3. Clique em **Create application**
4. Selecione **Create Worker**
5. Escolha um nome (ex: `downloads` ou `l2aegis-downloads`)
6. Clique em **Deploy**

### 2. Configurar o Binding do R2

1. No Worker criado, vá em **Settings** (Configurações)
2. Role até a seção **Variables** (Variáveis)
3. Em **R2 Bucket Bindings**, clique em **Add binding**
4. Configure:
   - **Variable name**: `R2_BUCKET` (exatamente assim, maiúsculas)
   - **R2 Bucket**: Selecione `aegisfiles`
5. Clique em **Save**

### 3. Adicionar o Código do Worker

1. No Worker, vá em **Code** (Código)
2. **Apague TODO o código existente**
3. Abra o arquivo: `Arquivos-subir/worker-optimized.js`
4. **Copie TODO o conteúdo**
5. **Cole no editor do Worker**
6. Clique em **Save and deploy**

### 4. Configurar Domínio Personalizado (IMPORTANTE)

Isso cria uma URL permanente e gratuita usando seu domínio:

1. No Worker, vá em **Settings** (Configurações)
2. Role até a seção **Triggers** (Gatilhos)
3. Em **Custom Domains**, clique em **Add Custom Domain**
4. Configure:
   - **Subdomain**: `downloads` (ou outro de sua preferência)
   - **Domain**: `l2aegis.com`
   - Isso criará: `https://downloads.l2aegis.com`
5. Clique em **Add Custom Domain**
6. Aguarde alguns minutos para o DNS propagar

### 5. Verificar se Está Funcionando

Após configurar o domínio personalizado, teste:

- **jogofull.xml**: `https://downloads.l2aegis.com/jogofull.xml`
- **UpdateInfo.xml**: `https://downloads.l2aegis.com/update/UpdateInfo.xml`
- **Arquivo de exemplo**: `https://downloads.l2aegis.com/update/system_en/l2.ini.zip`

## ✅ Vantagens do Plano Gratuito

- ✅ **100.000 requisições/dia** grátis
- ✅ **10ms CPU time** por requisição (suficiente para servir arquivos)
- ✅ **Cache ilimitado** no Edge
- ✅ **Sem custo de egress** (bandwidth) quando usando domínio personalizado
- ✅ **URL permanente** com seu domínio
- ✅ **CDN global** (arquivos servidos do servidor mais próximo)

## 🚀 Otimizações Implementadas

1. **Cache no Edge**: Arquivos ficam em servidores brasileiros após primeira requisição
2. **Range Requests**: Suporte a downloads resumíveis
3. **Streaming**: Arquivos grandes não carregam tudo na memória
4. **Cache Agressivo**: Arquivos imutáveis (zip, ukx, etc) cacheados por 1 ano
5. **CORS**: Configurado para permitir downloads de qualquer origem
6. **Compressão**: Automática via Cloudflare (gzip/brotli)

## 📝 URLs Finais

Após configurar, você terá:

- **Base URL**: `https://downloads.l2aegis.com`
- **jogofull.xml**: `https://downloads.l2aegis.com/jogofull.xml`
- **UpdateInfo.xml**: `https://downloads.l2aegis.com/update/UpdateInfo.xml`
- **Arquivos do jogo**: `https://downloads.l2aegis.com/update/Animations/arquivo.zip`

## 🔧 Atualizar Launcher

Depois de configurar o Worker, atualize as URLs no launcher para usar:

```
https://downloads.l2aegis.com
```

em vez de:

```
https://downloads.l2aegis.workers.dev
```

## ⚠️ Notas Importantes

- O domínio personalizado é **gratuito** e **permanente**
- A URL `*.workers.dev` também funciona, mas o domínio personalizado é mais profissional
- O cache é automático e transparente
- Não há limite de bandwidth no plano gratuito quando usando domínio personalizado

## 🆘 Troubleshooting

### Erro 404 ao acessar arquivos

1. Verifique se o binding `R2_BUCKET` está configurado corretamente
2. Verifique se os arquivos existem no R2
3. Verifique os logs do Worker no Cloudflare Dashboard

### Erro ao configurar domínio personalizado

1. Certifique-se de que o domínio está na Cloudflare
2. Aguarde alguns minutos para o DNS propagar
3. Verifique se o DNS está ativo (não pausado)

### Worker muito lento

1. Verifique se o cache está funcionando (primeira requisição é sempre mais lenta)
2. Verifique os logs do Worker para erros
3. Certifique-se de que está usando streaming (implementado no código)

