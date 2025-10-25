# Flutter Migration Guide

## ✅ Phase 1: COMPLETED - Basic App Structure

I've created the initial Flutter project structure with:

### Files Created:
```
flutter_app/
├── lib/
│   ├── main.dart                          # App entry point
│   ├── screens/
│   │   └── certificate_editor.dart        # Main editor screen
│   ├── models/
│   │   └── certificate_data.dart          # Data model (matches your JS data)
│   └── widgets/
│       ├── certificate_canvas.dart        # Canvas rendering widget
│       └── control_panel.dart             # Left sidebar controls
├── assets/
│   ├── templates/                         # Copy your template1.png, template2.png, template3.png here
│   └── icons/                             # Copy your before_i_do.png here
└── pubspec.yaml                           # Dependencies configuration
```

### Features Implemented:
- ✅ Indian flag color theme (green/white/red)
- ✅ Playfair Display font
- ✅ Template selection UI (3 templates)
- ✅ Control panel layout matching Electron version
- ✅ Text input fields (venue, guests, catering, color palette)
- ✅ Position sliders for images and text
- ✅ Certificate data model with all properties

### Still TODO (Next Phases):
- ⏳ **Phase 2:** Load template images from assets
- ⏳ **Phase 3:** Camera integration
- ⏳ **Phase 4:** Image upload and display
- ⏳ **Phase 5:** PDF export
- ⏳ **Phase 6:** Build Windows .exe

## How to Get Started

### 1. Install Flutter (see FLUTTER_SETUP.md)

Run the quick install script or follow manual steps.

### 2. Copy Template Files

Copy your existing template files:
```powershell
# Copy templates
Copy-Item "d:\Projects\before I do\template\*.png" "d:\Projects\before I do\flutter_app\assets\templates\"

# Copy icon
Copy-Item "d:\Projects\before I do\before_i_do.png" "d:\Projects\before I do\flutter_app\assets\icons\"
```

### 3. Install Dependencies

Open a new terminal (after Flutter is installed) and run:
```powershell
cd "d:\Projects\before I do\flutter_app"
flutter pub get
```

### 4. Run the App

```powershell
# Make sure Windows desktop is enabled
flutter config --enable-windows-desktop

# Run the app
flutter run -d windows
```

The app will launch in a new window!

### 5. Hot Reload

While the app is running, you can edit any `.dart` file and press `r` in the terminal to hot reload changes instantly (no restart needed)!

## Comparison: Electron vs Flutter

| Feature | Electron (Current) | Flutter (New) |
|---------|-------------------|---------------|
| File Size | 102 MB installer | ~30 MB installer |
| Startup Time | 3-5 seconds | <1 second |
| Memory Usage | 150-200 MB | 50-80 MB |
| Hot Reload | ❌ (need restart) | ✅ Instant |
| Native Feel | ⚠️ Web-like | ✅ Native |
| Camera Access | getUserMedia | Native camera API |
| PDF Export | jsPDF | Native PDF library |

## Next Steps

Once Flutter is installed and running:

1. **Test the basic UI** - See if the layout matches your Electron app
2. **Phase 2** - I'll help you load template images
3. **Phase 3** - Add camera functionality
4. **Phase 4** - Implement image rendering with proper positioning
5. **Phase 5** - Add PDF export
6. **Phase 6** - Build Windows installer (.exe)

## Migration Strategy

You can keep both versions during migration:
- **Electron app** (`index.html`, `script.js`) - Keep using for production
- **Flutter app** (`flutter_app/`) - Build features gradually

Once Flutter version has all features, you can:
- Keep Electron as web version (runs in browser)
- Use Flutter as desktop app (faster, smaller, native)

## Need Help?

After installing Flutter, let me know and I'll help you:
- Debug any installation issues
- Run the app for the first time
- Implement the remaining features
- Build the Windows installer

Ready to install Flutter? Follow **FLUTTER_SETUP.md**! 🚀
