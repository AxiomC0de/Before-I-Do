# Flutter Setup Guide for Windows

## Step 1: Install Flutter SDK

1. **Download Flutter:**
   - Go to: https://docs.flutter.dev/get-started/install/windows
   - Download the latest stable Flutter SDK (ZIP file)
   - Or download directly: https://storage.googleapis.com/flutter_infra_release/releases/stable/windows/flutter_windows_3.24.3-stable.zip

2. **Extract Flutter:**
   - Extract the ZIP file to `C:\src\flutter` (recommended location)
   - DO NOT install in `C:\Program Files\` (requires elevated privileges)

3. **Add Flutter to PATH:**
   - Search for "Environment Variables" in Windows Start menu
   - Click "Environment Variables"
   - Under "User variables", find "Path" and click "Edit"
   - Click "New" and add: `C:\src\flutter\bin`
   - Click "OK" on all dialogs

4. **Verify Installation:**
   ```powershell
   flutter doctor
   ```

## Step 2: Install Required Dependencies

Flutter doctor will show what's missing. You'll need:

### Visual Studio (for Windows desktop development)
- Download: https://visualstudio.microsoft.com/downloads/
- Install "Desktop development with C++" workload
- OR install Visual Studio Build Tools: https://visualstudio.microsoft.com/downloads/#build-tools-for-visual-studio-2022

### VS Code Extensions (if using VS Code)
```powershell
# Install Flutter extension (includes Dart)
code --install-extension dart-code.flutter
```

## Step 3: Enable Windows Desktop Support

```powershell
flutter config --enable-windows-desktop
```

## Step 4: Run Flutter Doctor

```powershell
flutter doctor -v
```

Fix any issues it reports. All checks should be ✓ green.

## Quick Install Script (Run in PowerShell as Administrator)

```powershell
# Download Flutter SDK
$flutterUrl = "https://storage.googleapis.com/flutter_infra_release/releases/stable/windows/flutter_windows_3.24.3-stable.zip"
$flutterZip = "$env:TEMP\flutter.zip"
$flutterPath = "C:\src\flutter"

# Download
Write-Host "Downloading Flutter SDK..."
Invoke-WebRequest -Uri $flutterUrl -OutFile $flutterZip

# Extract
Write-Host "Extracting Flutter..."
Expand-Archive -Path $flutterZip -DestinationPath "C:\src" -Force

# Add to PATH for current session
$env:Path += ";C:\src\flutter\bin"

# Add to PATH permanently (User level)
[Environment]::SetEnvironmentVariable(
    "Path",
    [Environment]::GetEnvironmentVariable("Path", "User") + ";C:\src\flutter\bin",
    "User"
)

# Enable Windows desktop
flutter config --enable-windows-desktop

# Run doctor
flutter doctor
```

## After Installation

Once Flutter is installed, close and reopen VS Code, then I'll create the Flutter project structure for you!

## Migration Plan

We'll gradually migrate features:
1. ✅ **Phase 1:** Basic Flutter app structure + UI layout (green/white/red theme)
2. ⏳ **Phase 2:** Template selection and image loading
3. ⏳ **Phase 3:** Camera integration for photo capture
4. ⏳ **Phase 4:** Text positioning controls and rendering
5. ⏳ **Phase 5:** PDF export functionality
6. ⏳ **Phase 6:** Build Windows executable

This way you can keep using your Electron app while building the Flutter version!
