@echo off
setlocal
pushd "%~dp0backend" || (echo ERROR: Extract into RC Website containing backend and frontend. & pause & exit /b 1)
findstr /C:"insightsVersion:2" "apps\analytics-service\src\oracle-analytics.repository.ts" >nul
if errorlevel 1 (
 echo ERROR: Scholar insights source is missing. Extract the ZIP contents into the correct RC Website root.
 popd
 pause
 exit /b 1
)
echo [OK] Latest scholar insights source installed.
echo Stop old backend processes before continuing.
echo Starting all backend services from %CD%
call npm run start:dev
popd
pause
