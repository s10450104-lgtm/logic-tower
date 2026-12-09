@echo off
chcp 65001 >nul
title Publish site to GitHub Pages
cd /d "%~dp0.."

git branch -D gh-pages >nul 2>nul
git subtree split --prefix=web -b gh-pages
if errorlevel 1 goto fail

git push -f origin gh-pages
if errorlevel 1 goto fail

echo.
echo Published. Wait about a minute, then open:
echo https://s10450104-lgtm.github.io/logic-tower/
pause
exit /b 0

:fail
echo.
echo Publish failed. Check that git is installed and this folder is connected to GitHub.
pause
exit /b 1
