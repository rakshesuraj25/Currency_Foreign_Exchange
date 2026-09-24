# ForexPay Backend Startup Script

Write-Host "--- Starting ForexPay Backend Ecosystem ---" -ForegroundColor Cyan

$rootDir = $PSScriptRoot
if (-not $rootDir) { $rootDir = "D:\Currency_Foreign_Exchange" }

$ports = @(8761, 8765, 9000, 8200, 8000, 8100, 5000)

Write-Host "Clearing backend ports: $($ports -join ', ')..." -ForegroundColor Yellow
foreach ($port in $ports) {
    $conn = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue
    if ($conn) {
        $pids = $conn.OwningProcess | Select-Object -Unique
        foreach ($pid in $pids) {
            if ($pid -gt 0) {
                Stop-Process -Id $pid -Force -ErrorAction SilentlyContinue
                Write-Host "Stopped process $pid on port $port"
            }
        }
    }
}

Write-Host "Ports cleared." -ForegroundColor Green

# 1. Eureka Naming Server
Write-Host "Starting Eureka Naming Server (8761)..." -ForegroundColor Magenta
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$rootDir\Backend\eureka-naming-server'; Write-Host '=== Eureka Naming Server (8761) ===' -ForegroundColor Magenta; mvn spring-boot:run"
Start-Sleep -Seconds 20

# 2. Spring Boot Microservices
Write-Host "Starting Spring Boot Microservices..." -ForegroundColor Magenta
$services = @(
    "Backend\api-gateway",
    "Backend\auth-service",
    "Backend\wallet-service",
    "Backend\foreign-exchange-plaza1",
    "Backend\currency-conversion-service"
)

foreach ($service in $services) {
    Write-Host "  -> Starting $service..."
    $serviceName = Split-Path $service -Leaf
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$rootDir\$service'; Write-Host '=== $serviceName ===' -ForegroundColor Cyan; mvn spring-boot:run"
}

# 3. Node.js RateService
Write-Host "Starting Node.js RateService (5000)..." -ForegroundColor Magenta
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$rootDir\backend-node'; Write-Host '=== RateService (5000) ===' -ForegroundColor Green; node server.js"

Write-Host "All backend systems launched! Please wait ~60 seconds for registration." -ForegroundColor Green
