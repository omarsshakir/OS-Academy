@echo off
rem ==========================================================================
rem  OS Academy - one-click start on Windows.
rem
rem  Installs what is missing, builds the web application the first time,
rem  then runs the OS Academy server at http://127.0.0.1:8000.
rem  After changing the source code, run:  npm run build
rem  For development with hot reload use:  npm run dev
rem ==========================================================================
setlocal
cd /d "%~dp0"
title OS Academy

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js 22.12 or newer is required - install Node.js 24 LTS: https://nodejs.org
  pause
  exit /b 1
)

where python >nul 2>nul
if errorlevel 1 (
  echo Python 3.11 or newer is required: https://www.python.org
  pause
  exit /b 1
)

if not exist node_modules (
  echo Installing web dependencies...
  call npm install
  if errorlevel 1 goto :failed
)

python -c "import fastapi, sqlalchemy, argon2, jwt, uvicorn" >nul 2>nul
if errorlevel 1 (
  echo Installing server dependencies...
  python -m pip install -r backend\requirements.txt
  if errorlevel 1 goto :failed
)

if not exist dist\index.html (
  echo Building OS Academy...
  call npm run build
  if errorlevel 1 goto :failed
)

echo.
echo   OS Academy is starting at http://127.0.0.1:8000
echo   Close this window or press Ctrl+C to stop it.
echo.
start "" cmd /c "timeout /t 3 >nul & start http://127.0.0.1:8000"
python backend\run.py
goto :eof

:failed
echo.
echo Something went wrong - see the messages above.
pause
exit /b 1
