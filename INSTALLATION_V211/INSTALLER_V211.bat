@echo off
chcp 65001 >nul
title Installation LYS V211 - Favicon et musique Revolution
cd /d "%~dp0"
if not exist "INSTALLER_V211.ps1" (
  echo ERREUR : INSTALLER_V211.ps1 est introuvable.
  echo Extrais l'archive complete et conserve le dossier INSTALLATION_V211.
  pause
  exit /b 1
)
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0INSTALLER_V211.ps1"
if errorlevel 1 (
  echo.
  echo L'installation a rencontre une erreur. Consulte le message ci-dessus.
  pause
  exit /b 1
)
echo.
echo Installation terminee.
pause
