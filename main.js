const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');

let mainWindow;

// Enable performance optimizations for low-end PCs
app.commandLine.appendSwitch('disable-renderer-backgrounding');
app.commandLine.appendSwitch('enable-gpu-rasterization');
app.commandLine.appendSwitch('enable-zero-copy');
app.commandLine.appendSwitch('disable-smooth-scrolling');
app.commandLine.appendSwitch('disable-features', 'CalculateNativeWinOcclusion');
app.commandLine.appendSwitch('disable-software-rasterizer');
app.commandLine.appendSwitch('disable-gpu-vsync');
app.commandLine.appendSwitch('enable-webgl');
app.commandLine.appendSwitch('ignore-gpu-blacklist');
app.commandLine.appendSwitch('num-raster-threads', '4'); // Multi-threaded rendering
app.commandLine.appendSwitch('enable-accelerated-2d-canvas');
app.commandLine.appendSwitch('disable-web-security'); // Faster loading
app.commandLine.appendSwitch('disable-http-cache'); // Use less disk IO

// Disable unnecessary features for better performance
app.commandLine.appendSwitch('disable-background-timer-throttling');
app.commandLine.appendSwitch('disable-breakpad');
app.commandLine.appendSwitch('disable-component-extensions-with-background-pages');
app.commandLine.appendSwitch('disable-extensions');
app.commandLine.appendSwitch('disable-features', 'TranslateUI,BlinkGenPropertyTrees');
app.commandLine.appendSwitch('disable-ipc-flooding-protection');
app.commandLine.appendSwitch('disable-default-apps');
app.commandLine.appendSwitch('disable-domain-reliability');

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 1400,
        height: 900,
        minWidth: 1200,
        minHeight: 700,
        title: 'Before I Do - Wedding Planner',
        icon: path.join(__dirname, 'assets/icon.png'),
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            webSecurity: false, // Better performance
            enablePreferredSizeMode: false,
            backgroundThrottling: false,
            spellcheck: false,
            v8CacheOptions: 'code',
            experimentalFeatures: true,
            scrollBounce: false,
            enableWebSQL: false,
            webgl: true,
            offscreen: false
        },
        backgroundColor: '#ffffff',
        show: false,
        paintWhenInitiallyHidden: false // Don't paint when hidden
    });

    // Remove the menu bar (File, Edit, View, Window, Help)
    Menu.setApplicationMenu(null);

    // Load the index.html file
    mainWindow.loadFile('index.html');

    // Show window when ready - show immediately without maximize for faster perception
    mainWindow.once('ready-to-show', () => {
        mainWindow.show();
        // Delay maximize slightly so window appears faster
        setImmediate(() => mainWindow.maximize());
    });

    // Open DevTools in development (optional)
    // mainWindow.webContents.openDevTools();

    mainWindow.on('closed', () => {
        mainWindow = null;
    });
}

// App event handlers
app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});

app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
        createWindow();
    }
});

// Handle any uncaught exceptions
process.on('uncaughtException', (error) => {
    console.error('Uncaught Exception:', error);
});
