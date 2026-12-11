@echo off
setlocal EnableExtensions
chcp 65001 >nul
title LYS V254 - Medias et Situation

set "PATCH=%~dp0site"
if not exist "%PATCH%\index.html" (
  echo ERREUR : Le dossier site du patch est incomplet.
  pause
  exit /b 1
)

cls
echo ============================================================
echo   LYS V254 - Correction des medias et refonte Situation
echo ============================================================
echo.
echo Cette mise a jour corrige les filtres medias, integre RT France
echo et remplace les anciennes cartes orbitales de Situation.
echo.
echo Collez le chemin du dossier qui contient le fichier index.html.
echo Exemple : C:\Mes sites\LYS
echo.
set /p "SITE=Chemin du dossier LYS : "
set "SITE=%SITE:"=%"
if not defined SITE (
  echo ERREUR : Aucun dossier n'a ete indique.
  pause
  exit /b 1
)
for %%I in ("%SITE%") do set "SITE=%%~fI"
if not exist "%SITE%\index.html" (
  echo.
  echo ERREUR : index.html est introuvable dans :
  echo %SITE%
  pause
  exit /b 1
)

set "BACKUP=%SITE%\_SAUVEGARDE_LYS_V254_%RANDOM%%RANDOM%"
mkdir "%BACKUP%" >nul 2>&1
if not exist "%BACKUP%" (
  echo ERREUR : Impossible de creer le dossier de sauvegarde.
  pause
  exit /b 1
)

echo.
echo Sauvegarde des fichiers existants...
robocopy "%SITE%" "%BACKUP%" index.html script.js media-dossiers.js commerce-france.js commerce-france.css /R:1 /W:1 /NFL /NDL /NJH /NJS >nul
if exist "%SITE%\assets\media\rt-france.webp" (
  robocopy "%SITE%\assets\media" "%BACKUP%\assets\media" rt-france.webp /R:1 /W:1 /NFL /NDL /NJH /NJS >nul
)
if exist "%SITE%\assets\situation\richesses" (
  robocopy "%SITE%\assets\situation\richesses" "%BACKUP%\assets\situation\richesses" *.jpg /R:1 /W:1 /NFL /NDL /NJH /NJS >nul
)

echo Installation des fichiers V254...
robocopy "%PATCH%" "%SITE%" /E /COPY:DAT /DCOPY:DAT /R:2 /W:2 /NFL /NDL /NJH /NJS
if errorlevel 8 goto INSTALL_FAILED

echo.
echo ============================================================
echo   INSTALLATION TERMINEE
echo ============================================================
echo.
echo Sauvegarde : %BACKUP%
echo.
echo Les categories medias sont maintenant explicites :
echo - Public : 10 medias
echo - Prive : 38 medias
echo - Communautaire : 23 medias
echo - International : RT France
echo.
echo Situation : cartes editoriales, logos cliquables et fiches
echo internes, sans redirection vers les sites des entreprises.
echo.
echo Fermez le navigateur puis rouvrez index.html, ou faites Ctrl+F5.
echo.
pause
exit /b 0

:INSTALL_FAILED
echo.
echo ERREUR : La copie des fichiers a echoue. Tentative de restauration...
robocopy "%BACKUP%" "%SITE%" index.html script.js media-dossiers.js commerce-france.js commerce-france.css /R:1 /W:1 /NFL /NDL /NJH /NJS >nul
if exist "%BACKUP%\assets\media" robocopy "%BACKUP%\assets\media" "%SITE%\assets\media" rt-france.webp /R:1 /W:1 /NFL /NDL /NJH /NJS >nul
if exist "%BACKUP%\assets\situation\richesses" robocopy "%BACKUP%\assets\situation\richesses" "%SITE%\assets\situation\richesses" *.jpg /R:1 /W:1 /NFL /NDL /NJH /NJS >nul
echo Restauration terminee. Le site a ete restaure a partir de la sauvegarde :
echo %BACKUP%
pause
exit /b 1
