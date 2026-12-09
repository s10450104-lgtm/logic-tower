@echo off
chcp 65001 >nul
title The Logic Tower
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo Node.js was not found. Opening the read-only problem browser...
  echo You can still read problems, write code and download .cpp files,
  echo but running code inside the page needs Node.js and g++.
  echo.
  start "" "%~dp0web\index.html"
  pause
  exit /b
)

node "%~dp0tools\judge-server.js" --open
echo.
echo Server stopped. You can close this window.
pause
