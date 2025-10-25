# Before I Do - Wedding Planner

A desktop application for creating beautiful wedding certificates with customizable templates.

## Features

- 3 customizable templates
- Photo upload with camera support
- Adjustable text and image positions
- Theme and color palette options
- Export as JPEG
- Cross-platform (Windows & macOS)

## Installation

### For Users

1. **Windows**: Download the `.exe` installer from the releases page and run it
2. **macOS**: Download the `.dmg` file, open it, and drag the app to Applications

### For Developers

1. Install dependencies:
```bash
npm install
```

2. Run in development mode:
```bash
npm start
```

3. Build for your platform:
```bash
# Windows
npm run build:win

# macOS
npm run build:mac

# Both platforms
npm run build:all
```

## Building the Application

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Build Instructions

1. Clone the repository
2. Install dependencies: `npm install`
3. Build the application:
   - For Windows: `npm run build:win`
   - For macOS: `npm run build:mac`
   - For both: `npm run build:all`

Built applications will be in the `dist` folder.

## Development

To run the application in development mode:

```bash
npm start
```

## Technologies Used

- Electron - Desktop application framework
- HTML5 Canvas - Certificate rendering
- jsPDF - PDF generation
- Vanilla JavaScript - No framework dependencies

## License

MIT License

## Support

For issues or questions, please open an issue on the GitHub repository.
