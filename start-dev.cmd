@echo off
title ZS Design Development Server
cd /d D:\codex\zs-design-site
set npm_config_cache=D:\codex\zs-design-site\.npm-cache

:check_port
set existing_pid=
for /f "tokens=5" %%P in ('netstat -ano ^| findstr /R /C:":5173 .*LISTENING"') do set existing_pid=%%P
if defined existing_pid (
  echo.
  echo ZS Design server is already running on port 5173. PID: %existing_pid%
  echo Open http://localhost:5173/ in your browser.
  echo Do not open another start-dev.cmd window.
  echo.
  pause
  exit /b 0
)

:restart
echo [%date% %time%] Starting Vite development server...>> dev-server.log
echo.
echo ZS Design development server starting...
echo Keep this window open. Exit logs: D:\codex\zs-design-site\dev-server.log
echo Browser: http://localhost:5173/ or http://127.0.0.1:5173/
echo.

call D:\codex\nodejs\npm.cmd run dev >> dev-server.log 2>&1
set exit_code=%errorlevel%

echo [%date% %time%] Vite exited with code %exit_code%. Restarting in 3 seconds...>> dev-server.log
echo Vite stopped unexpectedly. Restarting in 3 seconds...
timeout /t 3 /nobreak >nul
goto check_port
