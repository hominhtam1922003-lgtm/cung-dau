@echo off
setlocal
set "NODE_EXE=node"
where node >nul 2>&1
if errorlevel 1 (
  if exist "C:\Program Files\nodejs\node.exe" set "NODE_EXE=C:\Program Files\nodejs\node.exe"
)
echo Starting Phuong Hoang Trung Sinh local server on http://127.0.0.1:3000 ...
"%NODE_EXE%" "%~dp0server.mjs"
pause
