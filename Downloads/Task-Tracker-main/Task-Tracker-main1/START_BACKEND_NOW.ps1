# PowerShell script to start backend server
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Starting Task Tracker Backend Server" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Change to backend directory
$backendPath = Join-Path $PSScriptRoot "backend"
if (-not (Test-Path $backendPath)) {
    Write-Host "Error: Backend folder not found at: $backendPath" -ForegroundColor Red
    Write-Host "Current directory: $PWD" -ForegroundColor Yellow
    pause
    exit 1
}

Set-Location $backendPath
Write-Host "Changed to: $backendPath" -ForegroundColor Green
Write-Host ""

# Check if node_modules exists
if (-not (Test-Path "node_modules")) {
    Write-Host "Installing dependencies..." -ForegroundColor Yellow
    npm install
    Write-Host ""
}

# Check if .env exists
if (-not (Test-Path ".env")) {
    Write-Host "Warning: .env file not found!" -ForegroundColor Yellow
    Write-Host "Creating default .env file..." -ForegroundColor Yellow
    @"
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=tasktracker
PORT=5001
JWT_SECRET=your-secret-key-change-this-in-production
"@ | Out-File -FilePath ".env" -Encoding UTF8
    Write-Host "Created .env file. Please update it with your database credentials." -ForegroundColor Yellow
    Write-Host ""
}

# Check if port 5001 is in use
$portInUse = Get-NetTCPConnection -LocalPort 5001 -ErrorAction SilentlyContinue
if ($portInUse) {
    Write-Host "Warning: Port 5001 is already in use!" -ForegroundColor Yellow
    Write-Host "Process ID: $($portInUse.OwningProcess)" -ForegroundColor Yellow
    $response = Read-Host "Kill the process and continue? (Y/N)"
    if ($response -eq "Y" -or $response -eq "y") {
        Stop-Process -Id $portInUse.OwningProcess -Force
        Write-Host "Process killed." -ForegroundColor Green
        Start-Sleep -Seconds 2
    } else {
        Write-Host "Exiting..." -ForegroundColor Red
        exit 1
    }
}

Write-Host "Starting server..." -ForegroundColor Green
Write-Host ""
Write-Host "IMPORTANT: Keep this window open!" -ForegroundColor Yellow
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Yellow
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Start the server
npm start

