# Script para configurar todas las bases de datos
Write-Host "Configurando bases de datos..." -ForegroundColor Green

# Patients-MS
Write-Host "`nConfigurando Patients-MS..." -ForegroundColor Yellow
Set-Location apps\patients-ms
Remove-Item -Path "prisma\patients_db.db" -ErrorAction SilentlyContinue
Remove-Item -Path "prisma\patients_db.db-journal" -ErrorAction SilentlyContinue
Start-Sleep -Seconds 2
npx prisma db push --skip-generate
npx prisma generate
Set-Location ..\..

# Doctors-MS
Write-Host "`nConfigurando Doctors-MS..." -ForegroundColor Yellow
Set-Location apps\doctors-ms
npx prisma db push --skip-generate
npx prisma generate
Set-Location ..\..

# MedicalRecords-MS
Write-Host "`nConfigurando MedicalRecords-MS..." -ForegroundColor Yellow
Set-Location apps\medical-records-ms
npx prisma db push --skip-generate
npx prisma generate
Set-Location ..\..

Set-Location ..
Write-Host "`n¡Bases de datos configuradas correctamente!" -ForegroundColor Green
