# Craniora Academy - Upload to VPS Script (PowerShell)
# Run this from C:\craniora directory

$VPS_IP = "208.76.40.195"
$VPS_PORT = "1741"
$VPS_USER = "ubuntu"
$VPS_PASSWORD = "biru@VPS"
$PROJECT_DIR = "/home/ubuntu/craniora-academy"

Write-Host "🚀 Craniora Academy - Upload to VPS" -ForegroundColor Cyan
Write-Host "======================================" -ForegroundColor Cyan
Write-Host ""

# Check if plink and pscp are available (PuTTY tools)
$hasPutty = $false
try {
    pscp 2>&1 | Out-Null
    $hasPutty = $true
} catch {
    Write-Host "⚠️  PuTTY tools not found. Please install PuTTY or use manual upload." -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Download PuTTY from: https://www.putty.org/" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Or use manual upload methods below:" -ForegroundColor Yellow
    Write-Host ""
}

if ($hasPutty) {
    Write-Host "✅ PuTTY tools found" -ForegroundColor Green
    Write-Host ""
    
    # Create tar.gz archive
    Write-Host "📦 Creating archive..." -ForegroundColor Cyan
    tar -czf craniora-academy.tar.gz backend frontend deploy.sh
    Write-Host "✅ Archive created: craniora-academy.tar.gz" -ForegroundColor Green
    Write-Host ""
    
    # Upload to VPS
    Write-Host "📤 Uploading to VPS..." -ForegroundColor Cyan
    Write-Host "   This may take a few minutes..." -ForegroundColor Yellow
    
    $uploadCmd = "pscp -P $VPS_PORT -pw $VPS_PASSWORD craniora-academy.tar.gz ${VPS_USER}@${VPS_IP}:/home/ubuntu/"
    Invoke-Expression $uploadCmd
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Upload successful!" -ForegroundColor Green
        Write-Host ""
        
        # Connect and extract
        Write-Host "📂 Extracting files on VPS..." -ForegroundColor Cyan
        $extractCmd = @"
cd /home/ubuntu && \
mkdir -p craniora-academy && \
tar -xzf craniora-academy.tar.gz -C craniora-academy && \
chmod +x craniora-academy/deploy.sh && \
echo 'Files extracted successfully'
"@
        
        $sshCmd = "plink -P $VPS_PORT -pw $VPS_PASSWORD ${VPS_USER}@${VPS_IP} `"$extractCmd`""
        Invoke-Expression $sshCmd
        
        Write-Host ""
        Write-Host "✅ Files uploaded and extracted!" -ForegroundColor Green
        Write-Host ""
        Write-Host "🔄 Next steps:" -ForegroundColor Cyan
        Write-Host "   1. SSH to VPS: ssh -p $VPS_PORT ${VPS_USER}@${VPS_IP}" -ForegroundColor White
        Write-Host "   2. Run deployment: cd craniora-academy && bash deploy.sh" -ForegroundColor White
        Write-Host ""
    } else {
        Write-Host "❌ Upload failed" -ForegroundColor Red
    }
} else {
    Write-Host "📋 Manual Upload Instructions:" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Method 1: Using WinSCP (Recommended)" -ForegroundColor Yellow
    Write-Host "   1. Download WinSCP: https://winscp.net/eng/download.php" -ForegroundColor White
    Write-Host "   2. Install and open WinSCP" -ForegroundColor White
    Write-Host "   3. New Site:" -ForegroundColor White
    Write-Host "      - File protocol: SFTP" -ForegroundColor White
    Write-Host "      - Host: $VPS_IP" -ForegroundColor White
    Write-Host "      - Port: $VPS_PORT" -ForegroundColor White
    Write-Host "      - Username: $VPS_USER" -ForegroundColor White
    Write-Host "      - Password: $VPS_PASSWORD" -ForegroundColor White
    Write-Host "   4. Click 'Login'" -ForegroundColor White
    Write-Host "   5. Upload 'backend' and 'frontend' folders to /home/ubuntu/craniora-academy/" -ForegroundColor White
    Write-Host "   6. Upload 'deploy.sh' to /home/ubuntu/craniora-academy/" -ForegroundColor White
    Write-Host ""
    
    Write-Host "Method 2: Using FileZilla" -ForegroundColor Yellow
    Write-Host "   1. Download FileZilla: https://filezilla-project.org/" -ForegroundColor White
    Write-Host "   2. Install and open FileZilla" -ForegroundColor White
    Write-Host "   3. File > Site Manager > New Site" -ForegroundColor White
    Write-Host "   4. Settings:" -ForegroundColor White
    Write-Host "      - Protocol: SFTP" -ForegroundColor White
    Write-Host "      - Host: $VPS_IP" -ForegroundColor White
    Write-Host "      - Port: $VPS_PORT" -ForegroundColor White
    Write-Host "      - Logon Type: Normal" -ForegroundColor White
    Write-Host "      - User: $VPS_USER" -ForegroundColor White
    Write-Host "      - Password: $VPS_PASSWORD" -ForegroundColor White
    Write-Host "   5. Click 'Connect'" -ForegroundColor White
    Write-Host "   6. Upload folders to /home/ubuntu/craniora-academy/" -ForegroundColor White
    Write-Host ""
    
    Write-Host "Method 3: Using Git (If you have GitHub)" -ForegroundColor Yellow
    Write-Host "   1. Create GitHub repository" -ForegroundColor White
    Write-Host "   2. Push code to GitHub" -ForegroundColor White
    Write-Host "   3. SSH to VPS and clone:" -ForegroundColor White
    Write-Host "      ssh -p $VPS_PORT ${VPS_USER}@${VPS_IP}" -ForegroundColor White
    Write-Host "      cd /home/ubuntu" -ForegroundColor White
    Write-Host "      git clone https://github.com/your-username/craniora-academy.git" -ForegroundColor White
    Write-Host ""
}

Write-Host "======================================" -ForegroundColor Cyan
Write-Host "📖 Full deployment guide: DEPLOYMENT_VPS.md" -ForegroundColor Cyan
Write-Host "======================================" -ForegroundColor Cyan
