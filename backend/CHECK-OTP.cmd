@echo off
cd /d "%~dp0"
node scripts\check-password-reset.cjs
echo.
pause
