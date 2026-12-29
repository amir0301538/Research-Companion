@echo off
setlocal
pushd "%~dp0backend" || (echo ERROR: Backend folder not found. & pause & exit /b 1)
echo Checking source file in %CD%
findstr /C:"analytics/area-activity" "apps\api-gateway\src\phase2.controller.ts"
if errorlevel 1 echo ERROR: Backend files are not updated in this folder.
echo.
echo Checking running API on port 3000:
curl.exe -sS -i --max-time 20 "http://127.0.0.1:3000/api/v1/analytics/area-activity?yearFrom=2021&yearTo=2026"
echo.
echo HTTP 200 = new route active; 404 = old gateway or wrong backend folder; 503 = analytics or Oracle unavailable.
echo If startup says EADDRINUSE, stop the old backend first. Do not kill unrelated processes.
popd
pause
