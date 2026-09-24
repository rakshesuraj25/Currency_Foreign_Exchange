$root = "D:\Currency_Foreign_Exchange\Backend"

Write-Host "=== Building remaining JARs... ===" -ForegroundColor Cyan

$toBuild = @("api-gateway","auth-service","wallet-service","foreign-exchange-plaza1","currency-conversion-service")

foreach ($s in $toBuild) {
    Write-Host "Building $s ..." -ForegroundColor Yellow
    Push-Location "$root\$s"
    mvn clean package -DskipTests -q
    if ($LASTEXITCODE -eq 0) { Write-Host "  $s OK" -ForegroundColor Green }
    else { Write-Host "  $s FAILED!" -ForegroundColor Red }
    Pop-Location
}

Write-Host "=== All JARs ready. Starting services... ===" -ForegroundColor Cyan

# Start Eureka first
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Write-Host '=== EUREKA (8761) ===' -ForegroundColor Magenta; java -jar '$root\eureka-naming-server\target\eureka-naming-server-0.0.1-SNAPSHOT.jar'"
Write-Host "Waiting 20s for Eureka..." -ForegroundColor Yellow
Start-Sleep 20

# Start all others
$jars = @{
    "API-GATEWAY"              = "$root\api-gateway\target\api-gateway-0.0.1-SNAPSHOT.jar"
    "AUTH-SERVICE"             = "$root\auth-service\target\auth-service-0.0.1-SNAPSHOT.jar"
    "WALLET-SERVICE"           = "$root\wallet-service\target\wallet-service-0.0.1-SNAPSHOT.jar"
    "FOREX-PLAZA"              = "$root\foreign-exchange-plaza1\target\foreign-exchange-plaza1-0.0.1-SNAPSHOT.jar"
    "CURRENCY-CONVERSION"      = "$root\currency-conversion-service\target\currency-conversion-service-0.0.1-SNAPSHOT.jar"
}

foreach ($name in $jars.Keys) {
    $jar = $jars[$name]
    if (Test-Path $jar) {
        Write-Host "Starting $name..." -ForegroundColor Green
        Start-Process powershell -ArgumentList "-NoExit", "-Command", "Write-Host '=== $name ===' -ForegroundColor Cyan; java -jar '$jar'"
    } else {
        Write-Host "JAR NOT FOUND for $name : $jar" -ForegroundColor Red
    }
}

Write-Host "=== Done! Open http://localhost:5173 ===" -ForegroundColor Green
