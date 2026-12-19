@echo off
setlocal
title NEXORA-MATH 1.4 Downloader

set "SCRIPT=%TEMP%\Download-NEXORA-MATH-1.4.ps1"
set "URL=https://nexora-math.vercel.app/downloads/Download-NEXORA-MATH-1.4.ps1"

echo.
echo NEXORA-MATH 1.4 - Official Windows Downloader
echo ---------------------------------------------
echo This will download and verify the official 2.94 GB package.
echo.
echo Please keep this window open until the process finishes.
echo.

powershell.exe -NoLogo -NoProfile -ExecutionPolicy Bypass -Command "try { [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; Invoke-WebRequest -Uri '%URL%' -OutFile '%SCRIPT%' -UseBasicParsing; if (-not (Test-Path '%SCRIPT%')) { throw 'Downloader script was not received.' }; & '%SCRIPT%'; if ($LASTEXITCODE -and $LASTEXITCODE -ne 0) { exit $LASTEXITCODE } } catch { Write-Host ('ERROR: ' + $_.Exception.Message) -ForegroundColor Red; exit 1 }"
if errorlevel 1 (
  echo.
  echo The downloader could not start. Check your internet connection and try again.
  pause
  exit /b 1
)

endlocal
