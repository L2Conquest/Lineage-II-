@echo off
REM Script para configurar secrets do R2 no Firebase Functions (Windows)
REM Execute este script na raiz do projeto

echo ==========================================
echo Configurando Secrets do R2 no Firebase
echo ==========================================
echo.

REM Valores padrao - L2 Eregion (conta aegisfiles)
set R2_ACCOUNT_ID=bb606f3821d5098625f7b5c5bbd5c7b7
set R2_BUCKET_NAME=aegisfiles

echo Valores que serao configurados:
echo   R2_ACCOUNT_ID: %R2_ACCOUNT_ID%
echo   R2_BUCKET_NAME: %R2_BUCKET_NAME%
echo.
echo Voce precisara fornecer:
echo   - R2_ACCESS_KEY_ID
echo   - R2_SECRET_ACCESS_KEY
echo.

REM Ler valores do .env se existir
if exist "Arquivos-subir\.env" (
    echo [Arquivo .env encontrado, leia os valores manualmente]
    echo.
)

echo.
echo Configurando secrets...
echo.
echo 1/4 Configurando R2_ACCOUNT_ID...
echo %R2_ACCOUNT_ID% | firebase functions:secrets:set R2_ACCOUNT_ID

echo.
echo 2/4 Configurando R2_BUCKET_NAME...
echo %R2_BUCKET_NAME% | firebase functions:secrets:set R2_BUCKET_NAME

echo.
echo 3/4 Configurando R2_ACCESS_KEY_ID...
echo Por favor, insira o R2_ACCESS_KEY_ID quando solicitado:
firebase functions:secrets:set R2_ACCESS_KEY_ID

echo.
echo 4/4 Configurando R2_SECRET_ACCESS_KEY...
echo Por favor, insira o R2_SECRET_ACCESS_KEY quando solicitado:
firebase functions:secrets:set R2_SECRET_ACCESS_KEY

echo.
echo ==========================================
echo Secrets configurados com sucesso!
echo ==========================================
echo.
echo Proximo passo: fazer deploy das functions
echo   firebase deploy --only functions
echo.
pause

