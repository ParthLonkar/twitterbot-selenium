@echo off
REM X Automation Platform - Windows Setup Script

echo.
echo ╔════════════════════════════════════════════════════════╗
echo ║     X (Twitter) Automation Platform - Setup Script    ║
echo ╚════════════════════════════════════════════════════════╝
echo.

REM Check if Node.js is installed
echo Checking prerequisites...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed or not in PATH.
    echo Download from: https://nodejs.org/
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo [OK] Node.js found: %NODE_VERSION%

npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] npm is not installed.
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i
echo [OK] npm found: %NPM_VERSION%
echo.

REM Setup options
echo Installation Options:
echo 1. Local setup (Node.js)
echo 2. Docker setup (Docker Desktop)
set /p SETUP_OPTION="Choose option (1 or 2): "

if "%SETUP_OPTION%"=="1" (
    echo.
    echo Setting up for local development...
    echo.
    
    REM Check for existing node_modules
    if exist "node_modules" (
        echo [WARN] node_modules already exists. Skipping installation...
    ) else (
        echo Installing npm dependencies...
        call npm install
        if %errorlevel% neq 0 (
            echo [ERROR] npm install failed
            pause
            exit /b 1
        )
        echo [OK] Dependencies installed
    )
    
    echo.
    echo [OK] Setup complete!
    echo.
    echo To start the application:
    echo.
    echo Terminal 1 (Backend):
    echo   npm start
    echo.
    echo Terminal 2 (Frontend):
    echo   npm install react lucide-react
    echo   npm run dev
    echo.
    echo Then open: http://localhost:3000
    echo.
    
) else if "%SETUP_OPTION%"=="2" (
    REM Check if Docker is installed
    docker --version >nul 2>&1
    if %errorlevel% neq 0 (
        echo [ERROR] Docker is not installed.
        echo Download Docker Desktop from: https://www.docker.com/products/docker-desktop
        pause
        exit /b 1
    )
    
    for /f "tokens=*" %%i in ('docker --version') do set DOCKER_VERSION=%%i
    echo [OK] Docker found: %DOCKER_VERSION%
    
    docker-compose --version >nul 2>&1
    if %errorlevel% neq 0 (
        echo [ERROR] Docker Compose is not installed.
        pause
        exit /b 1
    )
    
    for /f "tokens=*" %%i in ('docker-compose --version') do set DOCKER_COMPOSE_VERSION=%%i
    echo [OK] Docker Compose found: %DOCKER_COMPOSE_VERSION%
    echo.
    
    echo Starting Docker containers...
    call docker-compose up -d
    
    if %errorlevel% neq 0 (
        echo [ERROR] Failed to start Docker containers
        pause
        exit /b 1
    )
    
    echo.
    echo [OK] All services started!
    echo.
    echo Container Status:
    docker-compose ps
    echo.
    echo Waiting for services to be ready...
    timeout /t 5 /nobreak
    
    echo.
    echo [OK] Setup complete!
    echo.
    echo Access the application:
    echo Frontend: http://localhost:3000
    echo Backend:  http://localhost:5000
    echo.
    echo Useful commands:
    echo   docker-compose logs -f      - View logs
    echo   docker-compose ps           - Check status
    echo   docker-compose down         - Stop services
    echo.
    
) else (
    echo [ERROR] Invalid option. Please choose 1 or 2.
    pause
    exit /b 1
)

echo Test Accounts:
echo   alice / password123
echo   bob / password456
echo   charlie / password789
echo.

echo Documentation:
echo   - README.md - Full setup guide
echo   - TESTING.md - API testing guide
echo   - PROJECT_GUIDE.md - Complete overview
echo   - QUICK_START.md - Quick reference
echo.

echo ╔════════════════════════════════════════════════════════╗
echo ║              Ready to use! 🚀                          ║
echo ╚════════════════════════════════════════════════════════╝
echo.

pause
