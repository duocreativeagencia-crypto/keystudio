@echo off
rem ===== KeyStudio - abre o estudio offline numa janela propria =====
set "APP=%~dp0index.html"
set "URL=file:///%APP:\=/%"
set "PROF=%LOCALAPPDATA%\KeyStudioPerfil"
for %%B in ("%ProgramFiles%\Google\Chrome\Application\chrome.exe" "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe" "%LOCALAPPDATA%\Google\Chrome\Application\chrome.exe" "%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe") do (
  if exist %%B (
    start "" %%B --app="%URL%" --user-data-dir="%PROF%" --autoplay-policy=no-user-gesture-required --start-maximized
    exit /b
  )
)
echo Nao encontrei o Google Chrome nem o Microsoft Edge. Abra o arquivo index.html no Chrome ou Edge.
pause
