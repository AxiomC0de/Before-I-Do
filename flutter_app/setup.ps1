# Flutter App Setup Script
# Run this after installing Flutter SDK

Write-Host "========================================" -ForegroundColor Green
Write-Host "Before I Do - Flutter Setup" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

# Check if Flutter is installed
Write-Host "Checking Flutter installation..." -ForegroundColor Cyan
try {
    $flutterVersion = flutter --version 2>&1 | Select-Object -First 1
    Write-Host "✓ Flutter found: $flutterVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Flutter not found!" -ForegroundColor Red
    Write-Host "Please install Flutter first (see FLUTTER_SETUP.md)" -ForegroundColor Yellow
    exit 1
}

Write-Host ""

# Enable Windows desktop
Write-Host "Enabling Windows desktop support..." -ForegroundColor Cyan
flutter config --enable-windows-desktop
Write-Host "✓ Windows desktop enabled" -ForegroundColor Green

Write-Host ""

# Navigate to flutter_app directory
$flutterAppDir = "d:\Projects\before I do\flutter_app"
Set-Location $flutterAppDir
Write-Host "Working directory: $flutterAppDir" -ForegroundColor Cyan

Write-Host ""

# Copy template files
Write-Host "Copying template files..." -ForegroundColor Cyan
$templateSource = "d:\Projects\before I do\template"
$templateDest = "d:\Projects\before I do\flutter_app\assets\templates"

if (Test-Path $templateSource) {
    Copy-Item "$templateSource\*.png" $templateDest -Force
    Write-Host "✓ Templates copied" -ForegroundColor Green
} else {
    Write-Host "⚠ Template folder not found, skipping..." -ForegroundColor Yellow
}

# Copy icon
Write-Host "Copying app icon..." -ForegroundColor Cyan
$iconSource = "d:\Projects\before I do\before_i_do.png"
$iconDest = "d:\Projects\before I do\flutter_app\assets\icons"

if (Test-Path $iconSource) {
    Copy-Item $iconSource $iconDest -Force
    Write-Host "✓ Icon copied" -ForegroundColor Green
} else {
    Write-Host "⚠ Icon not found, skipping..." -ForegroundColor Yellow
}

Write-Host ""

# Install dependencies
Write-Host "Installing Flutter dependencies..." -ForegroundColor Cyan
Write-Host "(This may take a few minutes...)" -ForegroundColor Yellow
flutter pub get

if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Dependencies installed" -ForegroundColor Green
} else {
    Write-Host "✗ Failed to install dependencies" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "Setup Complete! ✓" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "To run the app:" -ForegroundColor Cyan
Write-Host "  cd '$flutterAppDir'" -ForegroundColor White
Write-Host "  flutter run -d windows" -ForegroundColor White
Write-Host ""
Write-Host "To build Windows installer:" -ForegroundColor Cyan
Write-Host "  flutter build windows" -ForegroundColor White
Write-Host "  flutter pub run msix:create" -ForegroundColor White
Write-Host ""
Write-Host "Happy coding! 🚀" -ForegroundColor Green
