# Script para iniciar todos los servicios
Write-Host "Iniciando servicios del sistema hospitalario..." -ForegroundColor Green

# Verificar que NATS esté corriendo
Write-Host "`nVerificando NATS..." -ForegroundColor Yellow
$natsProcess = Get-Process -Name "nats-server" -ErrorAction SilentlyContinue
if (-not $natsProcess) {
    Write-Host "ADVERTENCIA: NATS no está corriendo. Por favor inicia NATS antes de continuar." -ForegroundColor Red
    Write-Host "Puedes usar: docker run -d -p 4222:4222 nats:latest" -ForegroundColor Yellow
}

# Verificar que MongoDB esté corriendo
Write-Host "`nVerificando MongoDB..." -ForegroundColor Yellow
$mongoProcess = Get-Process -Name "mongod" -ErrorAction SilentlyContinue
if (-not $mongoProcess) {
    Write-Host "ADVERTENCIA: MongoDB no está corriendo. Por favor inicia MongoDB antes de continuar." -ForegroundColor Red
    Write-Host "Puedes usar: docker run -d -p 27017:27017 mongo:latest" -ForegroundColor Yellow
}

# Configurar bases de datos si no existen
Write-Host "`nConfigurando bases de datos..." -ForegroundColor Yellow

# Patients-MS
Write-Host "Configurando Patients-MS..." -ForegroundColor Cyan
Set-Location apps\patients-ms
if (-not (Test-Path "prisma\patients_db.db")) {
    npx prisma db push --skip-generate 2>$null
}
npx prisma generate 2>$null
Set-Location ..\..

# Doctors-MS
Write-Host "Configurando Doctors-MS..." -ForegroundColor Cyan
Set-Location apps\doctors-ms
if (-not (Test-Path "prisma\doctors_db.db")) {
    npx prisma db push --skip-generate 2>$null
}
npx prisma generate 2>$null
Set-Location ..\..

# MedicalRecords-MS
Write-Host "Configurando MedicalRecords-MS..." -ForegroundColor Cyan
Set-Location apps\medical-records-ms
if (-not (Test-Path "prisma\medicalRecords_db.db")) {
    npx prisma db push --skip-generate 2>$null
}
npx prisma generate 2>$null
Set-Location ..\..

Set-Location ..

Write-Host "`nIniciando microservicios..." -ForegroundColor Green
Write-Host "Abre 5 terminales y ejecuta en cada una:" -ForegroundColor Yellow
Write-Host "  Terminal 1: npm run start:patients" -ForegroundColor Cyan
Write-Host "  Terminal 2: npm run start:doctors" -ForegroundColor Cyan
Write-Host "  Terminal 3: npm run start:appointments" -ForegroundColor Cyan
Write-Host "  Terminal 4: npm run start:medical-records" -ForegroundColor Cyan
Write-Host "  Terminal 5: npm run start:gateway" -ForegroundColor Cyan
Write-Host "`nO ejecuta: npm run start:all" -ForegroundColor Green
