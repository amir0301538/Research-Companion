@echo off
cd /d "%~dp0"
title Google Scholar Scraper - Oracle Database
if not exist ".venv\Scripts\python.exe" (
  py -m venv .venv
  if errorlevel 1 goto done
)
".venv\Scripts\python.exe" -c "import playwright, PIL, oracledb" >nul 2>&1
if errorlevel 1 (
  ".venv\Scripts\python.exe" -m pip install -r requirements.txt
  if errorlevel 1 goto done
  ".venv\Scripts\python.exe" -m playwright install chromium
  if errorlevel 1 goto done
)
echo Open http://127.0.0.1:8769/scraper after connection verification.
".venv\Scripts\python.exe" schema_server.py
:done
pause
