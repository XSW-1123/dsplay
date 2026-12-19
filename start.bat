@echo off
chcp 65001 >nul 2>&1
title DSPlay
cd /d "%~dp0"

echo.
echo   ========================================
echo            DSPlay - 数据结构可视化平台
echo   ========================================
echo.

where node >nul 2>nul
if errorlevel 1 (
    echo [ERROR] Node.js not found! Please install Node.js first.
    echo Download: https://nodejs.org/
    pause
    exit /b 1
)

echo [INFO] Node.js version:
call node -v
echo.

if not exist "node_modules" (
    echo [INFO] Installing dependencies...
    call npm install
    if errorlevel 1 (
        echo [ERROR] npm install failed!
        pause
        exit /b 1
    )
    echo [DONE] Dependencies installed.
    echo.
)

echo [START] Starting dev server...
echo [TIP]  Browser will open at http://localhost:3000
echo [TIP]  Press Ctrl+C to stop
echo.

call npm run dev -- --port 3000 --open
pause
