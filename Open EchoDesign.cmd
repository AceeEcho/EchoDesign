@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>&1 || (echo Install Node.js 20 or newer to run EchoDesign. & pause & exit /b 1)
node scripts/launch.mjs
if errorlevel 1 pause
