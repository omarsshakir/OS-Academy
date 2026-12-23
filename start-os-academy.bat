@echo off
rem ==========================================================================
rem  OS Academy - one-click start on Windows.
rem
rem  OS Academy is a static site: there is no server to run. This installs
rem  what is missing, builds the site the first time, and opens the build at
rem  http://localhost:4173/OS-Academy/ - the same sub-path GitHub Pages
rem  serves it from.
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

if not exist node_modules (
  echo Installing dependencies...
  call npm install
  if errorlevel 1 goto :failed
)

if not exist dist\404.html (
  echo Building OS Academy...
  call npm run build
  if errorlevel 1 goto :failed
)

echo.
echo   OS Academy is at http://localhost:4173/OS-Academy/
echo   Close this window or press Ctrl+C to stop it.
echo.
call npx vite preview --open
goto :eof

:failed
echo.
echo Something went wrong - see the messages above.
pause
exit /b 1
