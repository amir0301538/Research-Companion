@echo off
cd /d "%~dp0"
where py >nul 2>nul
if errorlevel 1 (
  python tools\setup-university-photos.py
) else (
  py -3 tools\setup-university-photos.py
)
echo.
echo Review the results above. Then refresh your website.
pause
