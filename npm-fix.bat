@echo off
REM X Automation Platform - NPM Fix Script for Windows
REM Run this if you get npm ETARGET error

echo.
echo ╔════════════════════════════════════════════════════════╗
echo ║          NPM Installation Fix - Windows                ║
echo ╚════════════════════════════════════════════════════════╝
echo.

REM Check if npm is installed
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] npm is not installed or not in PATH
    pause
    exit /b 1
)

echo [OK] npm found: 
npm --version
echo.

REM Ask for confirmation
echo This script will:
echo   1. Clear npm cache
echo   2. Delete node_modules folder
echo   3. Delete package-lock.json
echo   4. Reinstall with fixed package.json
echo.

set /p CONFIRM="Continue? (y/n): "
if /i not "%CONFIRM%"=="y" (
    echo Cancelled.
    exit /b 0
)

echo.
echo ═════════════════════════════════════════════════════════
echo.

REM Step 1: Clear npm cache
echo [1/4] Clearing npm cache...
call npm cache clean --force
if %errorlevel% neq 0 (
    echo [ERROR] Failed to clear cache
    pause
    exit /b 1
)
echo [OK] Cache cleared
echo.

REM Step 2: Delete node_modules
echo [2/4] Removing node_modules...
if exist "node_modules" (
    rmdir /s /q "node_modules"
    echo [OK] node_modules deleted
) else (
    echo [OK] node_modules not found (already clean)
)
echo.

REM Step 3: Delete package-lock.json
echo [3/4] Removing package-lock.json...
if exist "package-lock.json" (
    del /q "package-lock.json"
    echo [OK] package-lock.json deleted
) else (
    echo [OK] package-lock.json not found (already clean)
)
echo.

REM Step 4: Reinstall
echo [4/4] Installing dependencies with fixed package.json...
echo.
call npm install
if %errorlevel% neq 0 (
    echo.
    echo [ERROR] npm install failed
    echo Try running: npm install --legacy-peer-deps
    pause
    exit /b 1
)

echo.
echo ═════════════════════════════════════════════════════════
echo.
echo [OK] Installation successful!
echo.
echo Verify with:
echo   npm list jsonwebtoken
echo.
echo Next steps:
echo   npm start              (Terminal 1 - Backend)
echo   npm run dev            (Terminal 2 - Frontend)
echo.
pause
