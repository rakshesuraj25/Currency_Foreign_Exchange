$root = "D:\Currency_Foreign_Exchange\Backend"
$services = @("eureka-naming-server","api-gateway","auth-service","wallet-service","foreign-exchange-plaza1","currency-conversion-service")

Write-Host "=== Building all JARs in parallel (skip tests) ===" -ForegroundColor Cyan

$jobs = @()
foreach ($s in $services) {
    Write-Host "  -> Queuing build: $s" -ForegroundColor Yellow
    $jobs += Start-Job -ScriptBlock {
        param($path, $name)
        Set-Location $path
        $result = mvn clean package -DskipTests -q 2>&1
        if ($LASTEXITCODE -eq 0) { "$name BUILD OK" } else { "$name BUILD FAILED: $result" }
    } -ArgumentList "$root\$s", $s
}

Write-Host "Waiting for all builds to finish..." -ForegroundColor Cyan
$results = $jobs | Wait-Job | Receive-Job
$results | ForEach-Object { Write-Host $_ -ForegroundColor Green }

Write-Host "=== Starting Eureka first ===" -ForegroundColor Magenta
Start-Process powershell -ArgumentList "-NoExit", "-Command", "java -jar '$root\eureka-naming-server\target\eureka-naming-server-0.0.1-SNAPSHOT.jar'"
Write-Host "Waiting 20s for Eureka to be ready..." -ForegroundColor Yellow
Start-Sleep -Seconds 20

Write-Host "=== Starting remaining microservices ===" -ForegroundColor Magenta
Start-Process powershell -ArgumentList "-NoExit", "-Command", "java -jar '$root\api-gateway\target\api-gateway-0.0.1-SNAPSHOT.jar'"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "java -jar '$root\auth-service\target\auth-service-0.0.1-SNAPSHOT.jar'"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "java -jar '$root\wallet-service\target\wallet-service-0.0.1-SNAPSHOT.jar'"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "java -jar '$root\foreign-exchange-plaza1\target\foreign-exchange-plaza1-0.0.1-SNAPSHOT.jar'"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "java -jar '$root\currency-conversion-service\target\currency-conversion-service-0.0.1-SNAPSHOT.jar'"

Write-Host "=== All services launched! Frontend: http://localhost:5173 ===" -ForegroundColor Green
