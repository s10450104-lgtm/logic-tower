@echo off
chcp 65001 >nul
title The Logic Tower - LAN mode
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo Node.js was not found. Please install Node.js first.
  echo.
  pause
  exit /b
)

node "%~dp0tools\judge-server.js" --lan --open
echo.
echo Server stopped. You can close this window.
pause
