# Icon Files

Place your application icons in this folder:

- **icon.png** - 512x512 PNG (base icon)
- **icon.ico** - Windows icon (can be generated from PNG)
- **icon.icns** - macOS icon (can be generated from PNG)

## How to Create Icons

### Online Tools (Easiest)
1. Create a 512x512 PNG icon
2. Use https://cloudconvert.com/ or similar to convert:
   - PNG → ICO (for Windows)
   - PNG → ICNS (for macOS)

### Using Image Editors
- **Windows**: Use tools like IcoFX or GIMP
- **macOS**: Use built-in iconutil or apps like Image2Icon

### Command Line Tools

**For macOS (creating ICNS):**
```bash
mkdir icon.iconset
sips -z 16 16 icon.png --out icon.iconset/icon_16x16.png
sips -z 32 32 icon.png --out icon.iconset/icon_16x16@2x.png
sips -z 32 32 icon.png --out icon.iconset/icon_32x32.png
sips -z 64 64 icon.png --out icon.iconset/icon_32x32@2x.png
sips -z 128 128 icon.png --out icon.iconset/icon_128x128.png
sips -z 256 256 icon.png --out icon.iconset/icon_128x128@2x.png
sips -z 256 256 icon.png --out icon.iconset/icon_256x256.png
sips -z 512 512 icon.png --out icon.iconset/icon_256x256@2x.png
sips -z 512 512 icon.png --out icon.iconset/icon_512x512.png
cp icon.png icon.iconset/icon_512x512@2x.png
iconutil -c icns icon.iconset
```

## Current Status

Currently using placeholder icons. Replace with your custom wedding-themed icons for a professional look.

Suggested icon design:
- Wedding rings
- Heart with "I DO" text
- Elegant certificate/document symbol
- Use colors: Green, White, and Red (matching the app theme)
