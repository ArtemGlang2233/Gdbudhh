@echo off
chcp 65001 >nul
cd /d "%~dp0"
where node >nul 2>nul || (echo Установите Node 22 с nodejs.org и запустите снова & pause & exit /b 1)
node export-anim.mjs
pause
