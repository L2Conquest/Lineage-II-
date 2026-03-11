#!/bin/bash

# Script para configurar secrets do R2 no Firebase Functions
# Execute este script na raiz do projeto

echo "=========================================="
echo "Configurando Secrets do R2 no Firebase"
echo "=========================================="
echo ""

# Valores padrão - L2 Aegis (conta aegisfiles)
R2_ACCOUNT_ID="bb606f3821d5098625f7b5c5bbd5c7b7"
R2_BUCKET_NAME="aegisfiles"

echo "Valores que serão configurados:"
echo "  R2_ACCOUNT_ID: $R2_ACCOUNT_ID"
echo "  R2_BUCKET_NAME: $R2_BUCKET_NAME"
echo ""
echo "Você precisará fornecer:"
echo "  - R2_ACCESS_KEY_ID"
echo "  - R2_SECRET_ACCESS_KEY"
echo ""

# Ler valores do .env se existir
if [ -f "Arquivos-subir/.env" ]; then
    echo "📄 Arquivo .env encontrado, lendo valores..."
    source Arquivos-subir/.env
    
    if [ -n "$R2_ACCESS_KEY_ID" ]; then
        echo "✅ R2_ACCESS_KEY_ID encontrado no .env"
    fi
    
    if [ -n "$R2_SECRET_ACCESS_KEY" ]; then
        echo "✅ R2_SECRET_ACCESS_KEY encontrado no .env"
    fi
fi

echo ""
echo "Configurando secrets..."
echo ""

# Configurar R2_ACCOUNT_ID
echo "1/4 Configurando R2_ACCOUNT_ID..."
echo "$R2_ACCOUNT_ID" | firebase functions:secrets:set R2_ACCOUNT_ID

# Configurar R2_BUCKET_NAME
echo "2/4 Configurando R2_BUCKET_NAME..."
echo "$R2_BUCKET_NAME" | firebase functions:secrets:set R2_BUCKET_NAME

# Configurar R2_ACCESS_KEY_ID
if [ -n "$R2_ACCESS_KEY_ID" ]; then
    echo "3/4 Configurando R2_ACCESS_KEY_ID..."
    echo "$R2_ACCESS_KEY_ID" | firebase functions:secrets:set R2_ACCESS_KEY_ID
else
    echo "3/4 Configurando R2_ACCESS_KEY_ID..."
    echo "⚠️  Por favor, insira o R2_ACCESS_KEY_ID quando solicitado:"
    firebase functions:secrets:set R2_ACCESS_KEY_ID
fi

# Configurar R2_SECRET_ACCESS_KEY
if [ -n "$R2_SECRET_ACCESS_KEY" ]; then
    echo "4/4 Configurando R2_SECRET_ACCESS_KEY..."
    echo "$R2_SECRET_ACCESS_KEY" | firebase functions:secrets:set R2_SECRET_ACCESS_KEY
else
    echo "4/4 Configurando R2_SECRET_ACCESS_KEY..."
    echo "⚠️  Por favor, insira o R2_SECRET_ACCESS_KEY quando solicitado:"
    firebase functions:secrets:set R2_SECRET_ACCESS_KEY
fi

echo ""
echo "=========================================="
echo "✅ Secrets configurados com sucesso!"
echo "=========================================="
echo ""
echo "Próximo passo: fazer deploy das functions"
echo "  firebase deploy --only functions"
echo ""

