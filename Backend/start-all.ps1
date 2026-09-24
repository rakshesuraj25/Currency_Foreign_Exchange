# ForexPay Full Stack Startup Script

Write-Host "--- Starting ForexPay Platform ---" -ForegroundColor Cyan

$rootDir = "D:\Currency_Foreign_Exchange"

$ports = @(8761, 8765, 9000, 8200, 8000, 8100, 5000, 5173)

Write-Host "Clearing ports: $($ports -join ', ')..." -ForegroundColor Yellow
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
Start-Sleep -Seconds 15

# 2. Microservices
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

# 3. Node Backend (RateService)
Write-Host "Starting Node.js RateService (5000)..." -ForegroundColor Magenta
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$rootDir\backend-node'; Write-Host '=== RateService (5000) ===' -ForegroundColor Green; node server.js"

# 4. Frontend
Write-Host "Starting React Frontend (5173)..." -ForegroundColor Magenta
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$rootDir\frontend'; Write-Host '=== Frontend (5173) ===' -ForegroundColor Yellow; npm run dev"

Write-Host "==========================================================" -ForegroundColor Green
Write-Host "All systems launched in separate windows!" -ForegroundColor Green
Write-Host "Please wait ~45-60 seconds for microservices to register." -ForegroundColor Green
Write-Host "Access Dashboard at: http://localhost:5173" -ForegroundColor Green
Write-Host "==========================================================" -ForegroundColor Green
