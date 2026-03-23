@echo off
title Ecommerce Fullstack Project
echo ============================================
echo    Ecommerce Fullstack Design - Launcher
echo ============================================
echo.

:: Install backend dependencies
echo [1/4] Installing backend dependencies...
cd /d "%~dp0server"
call npm install
echo.

:: Install frontend dependencies
echo [2/4] Installing frontend dependencies...
cd /d "%~dp0client"
call npm install --legacy-peer-deps
echo.

:: Check for production mode
if "%1"=="production" goto production
if "%1"=="prod" goto production

:: DEV MODE (default)
echo [3/4] Starting Express.js backend on port 5000...
cd /d "%~dp0server"
start "Backend - Express.js (Port 5000)" cmd /k "node index.js"
timeout /t 2 >nul

echo [4/4] Starting React frontend on port 5173...
cd /d "%~dp0client"
start "Frontend - React+Vite (Port 5173)" cmd /k "npx vite --host"
timeout /t 5 >nul

echo.
echo ============================================
echo    DEV MODE - Both servers started!
echo    Frontend: http://localhost:5173
echo    Backend:  http://localhost:5000
echo ============================================
echo.
echo    Admin login: admin@shop.com / admin123
echo    User login:  user@shop.com  / user123
echo ============================================
echo.

start http://localhost:5173
goto end

:production
echo [3/4] Building React frontend for production...
cd /d "%~dp0client"
call npm run build
echo.

echo [4/4] Starting production server...
cd /d "%~dp0server"
start "Production Server (Port 5000)" cmd /k "node index.js"
timeout /t 3 >nul

echo.
echo ============================================
echo    PRODUCTION MODE - Server started!
echo    App: http://localhost:5000
echo ============================================
echo.
echo    Admin login: admin@shop.com / admin123
echo    User login:  user@shop.com  / user123
echo ============================================
echo.

start http://localhost:5000

:end
echo Press any key to close this window...
pause >nul
