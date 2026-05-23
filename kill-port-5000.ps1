# PowerShell script to kill process using port 5000
# Run this if you get "EADDRINUSE" error

Write-Host "Finding process using port 5000..." -ForegroundColor Cyan

$connections = Get-NetTCPConnection -LocalPort 5000 -State Listen -ErrorAction SilentlyContinue

if ($connections) {
    foreach ($conn in $connections) {
        $processId = $conn.OwningProcess
        $process = Get-Process -Id $processId -ErrorAction SilentlyContinue
        
        if ($process) {
            Write-Host "Found process: $($process.ProcessName) (PID: $processId)" -ForegroundColor Yellow
            Write-Host "Killing process..." -ForegroundColor Red
            Stop-Process -Id $processId -Force
            Write-Host "Process killed successfully!" -ForegroundColor Green
        }
    }
} else {
    Write-Host "No process found using port 5000" -ForegroundColor Green
}

Write-Host "`nYou can now run: npm run server" -ForegroundColor Cyan
