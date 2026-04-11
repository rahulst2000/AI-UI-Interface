@echo off
cd /d "%~dp0"
if not exist "%~dp0index.html" (
  echo Error: index.html not found in this folder.
  pause
  exit /b 1
)

explorer "%~dp0index.html"
if errorlevel 1 start "" "%~dp0index.html"
