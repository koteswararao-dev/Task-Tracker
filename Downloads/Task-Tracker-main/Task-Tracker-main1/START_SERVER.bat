@echo off
echo ========================================
echo Starting Task Tracker Backend Server
echo ========================================
echo.

REM Get the directory where this batch file is located
set "SCRIPT_DIR=%~dp0"
set "BACKEND_DIR=%SCRIPT_DIR%backend"

echo Current directory: %CD%
echo Script location: %SCRIPT_DIR%
echo Backend directory: %BACKEND_DIR%
echo.

REM Check if backend folder exists
if not exist "%BACKEND_DIR%" (
    echo ERROR: Backend folder not found at: %BACKEND_DIR%
    echo.
    echo Please make sure this file is in the Task-Tracker-main1 folder
    pause
    exit /b 1
)

REM Change to backend directory
cd /d "%BACKEND_DIR%"

REM Check if package.json exists
if not exist "package.json" (
    echo ERROR: package.json not found in backend folder!
    pause
    exit /b 1
)

echo Backend folder found!
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
    echo.
)

echo ========================================
echo Starting server...
echo ========================================
echo.
echo IMPORTANT: Keep this window open!
echo Press Ctrl+C to stop the server
echo.
echo ========================================
echo.

call npm start

echo.
echo Server stopped.
pause

