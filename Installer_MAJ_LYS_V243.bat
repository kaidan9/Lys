@echo off
setlocal
cd /d "%~dp0"
powershell.exe -NoProfile -ExecutionPolicy Bypass -STA -File "%~dp0Installer_MAJ_LYS_V243.ps1"
if errorlevel 1 (
  echo.
  echo L'installation a echoue. Consulte le message d'erreur.
)
pause
