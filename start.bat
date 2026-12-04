@echo off
chcp 65001 > nul
cd /d "%~dp0"
set PORT=8080
where py >nul 2>nul
if %errorlevel% equ 0 (
    py build_site.py
    if errorlevel 1 goto failed
    start http://localhost:8080
    py server.py
    goto end
)
where python >nul 2>nul
if %errorlevel% equ 0 (
    python build_site.py
    if errorlevel 1 goto failed
    start http://localhost:8080
    python server.py
    goto end
)
echo Python не найден. Установите Python 3.11+.
goto failed
:failed
echo Ошибка запуска. Проверьте README.md.
pause
:end
