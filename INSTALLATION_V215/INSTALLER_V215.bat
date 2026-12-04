@echo off
chcp 65001 >nul
title LYS V215 - Navigation glow clearance
cd /d "%~dp0"
if not exist "INSTALLER_V215.ps1" (
  echo ERROR: INSTALLER_V215.ps1 was not found.
  echo Extract the complete INSTALLATION_V215 folder next to index.html.
  pause
  exit /b 1
)
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0INSTALLER_V215.ps1"
if errorlevel 1 (
  echo.
  echo Installation failed. Check the message above.
  pause
  exit /b 1
)
echo.
echo Installation complete.
pause
