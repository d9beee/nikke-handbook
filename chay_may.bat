@echo off
rem Chay So tay chi huy NIKKE tren may o http://localhost:8080 (khong can Python)
rem Bam dup file nay. Dung: Ctrl+C hoac dong cua so.
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0chay_may.ps1" %*
pause
