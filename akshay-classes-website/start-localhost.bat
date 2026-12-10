@echo off
setlocal
cd /d "%~dp0"
set PORT=%~1
if "%PORT%"=="" set PORT=8080

powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0_server.ps1" -Port %PORT%
if errorlevel 1 (
  echo.
  echo Failed to start local server on port %PORT%.
  pause
)
