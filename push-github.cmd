@echo off
title Push ZS Design Site to GitHub
cd /d D:\codex\zs-design-site

echo Pushing main to https://github.com/Alexelme/ZSGPT.git
echo Complete the GitHub sign-in prompt if it appears.
echo.

D:\codex\Git\cmd\git.exe -c safe.directory=D:/codex/zs-design-site push -u origin main

echo.
if errorlevel 1 (
  echo Push failed. Check the message above and confirm your GitHub access.
) else (
  echo Push completed successfully.
)
pause
