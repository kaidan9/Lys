@echo off
chcp 65001 >nul
title Installation LYS V247 - Design Finance des sondages
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0Installer_MAJ_LYS_V247.ps1"
if errorlevel 1 pause
