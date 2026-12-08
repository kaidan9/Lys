@echo off
setlocal
chcp 65001 >nul
title Correctifs affiliations LYS V236
powershell.exe -NoLogo -NoProfile -ExecutionPolicy Bypass -STA -File "%~dp0Installer_MAJ_LYS_V236.ps1" %*
set "RC=%ERRORLEVEL%"
if not "%RC%"=="0" (
  echo.
  echo La mise a jour n'a pas ete terminee. Consulte le message ci-dessus.
  pause
)
exit /b %RC%
