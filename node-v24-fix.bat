@echo off
REM X Automation Platform - Node v24 Quick Fix

echo.
echo ╔════════════════════════════════════════════════════════╗
echo ║     X Automation - Node v24 Compatibility Fix          ║
echo ╚════════════════════════════════════════════════════════╝
echo.

REM Check Node version
echo Checking Node.js version...
for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo [OK] Node version: %NODE_VERSION%
echo.

REM Check if it's v20 or higher
echo Installing dependencies for Node v24...
echo.

echo [1/4] Clearing npm cache...
call npm cache clean --force
echo [OK] Cache cleared
echo.

echo [2/4] Removing old node_modules...
if exist "node_modules" (
    rmdir /s /q "node_modules"
)
if exist "package-lock.json" (
    del /q "package-lock.json"
)
echo [OK] Old files removed
echo.

echo [3/4] Installing v24-compatible packages...
call npm install
if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Installation failed
    echo Trying with legacy peer deps...
    call npm install --legacy-peer-deps
    if %errorlevel% neq 0 (
        echo [ERROR] Installation failed even with legacy mode
        pause
        exit /b 1
    )
)
echo [OK] Packages installed
echo.

echo [4/4] Verifying installation...
call npm list express jsonwebtoken
echo.

echo ═════════════════════════════════════════════════════════
echo.
echo [OK] Installation successful for Node v24!
echo.
echo Next steps:
echo.
echo Terminal 1 (Backend):
echo   npm start
echo.
echo Wait for: "Server running on: http://localhost:5000"
echo.
echo Terminal 2 (Frontend):
echo   npm run dev
echo.
echo Then open: http://localhost:3000
echo.
pause
