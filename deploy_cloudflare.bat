@echo off
setlocal

title Deploy Cloudflare Pages

rem ==========================================================
rem  Mantener la ventana ABIERTA SIEMPRE.
rem  Relanza el script en una ventana cmd /k permanente.
rem ==========================================================
if not defined KEEP_OPEN (
    set "KEEP_OPEN=1"
    start "Deploy Cloudflare Pages" cmd /k "call ""%~f0"""
    exit /b 0
)

cd /d "%~dp0"

set "WRANGLER=wrangler"
where wrangler >nul 2>nul
if %errorlevel% neq 0 set "WRANGLER=npx wrangler"

echo.
echo ==========================================================
echo  Desplegando en Cloudflare Pages...
echo  Proyecto : portafolio-ssnk
echo  Rama     : master
echo  URL      : https://master.portafolio-ssnk.pages.dev/
echo ==========================================================
echo.

%WRANGLER% pages deploy . --project-name portafolio-ssnk --branch master --commit-dirty=true
set "DEPLOY_ERROR=%errorlevel%"

echo.
if "%DEPLOY_ERROR%"=="0" (
    echo ==========================================================
    echo  [OK] Deploy completado con exito.
    echo  URL: https://master.portafolio-ssnk.pages.dev/
    echo ==========================================================
    echo.
    echo  Abriendo el sitio en el navegador...
    start "" "https://master.portafolio-ssnk.pages.dev/"
) else (
    echo ==========================================================
    echo  [ERROR] Fallo el deploy. Revisa los mensajes de arriba.
    echo ==========================================================
)

echo.
echo  ==========================================================
echo  La ventana queda ABIERTA para que veas la URL.
echo  Para cerrarla, escribe: exit   y presiona Enter.
echo  ==========================================================
echo.

exit /b 0