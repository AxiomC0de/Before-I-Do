// Get DOM elements
const canvas = document.getElementById('certificateCanvas');
const ctx = canvas.getContext('2d', { 
    alpha: false,
    desynchronized: true, // Better performance for animations
    willReadFrequently: false
});
const canvasWrapper = document.getElementById('canvasWrapper');
const canvasContainer = document.getElementById('canvasContainer');
const templateSelect = document.getElementById('templateSelect');
const brideNameInput = document.getElementById('brideName');
const groomNameInput = document.getElementById('groomName');
const themeInput = document.getElementById('theme');
const venueInput = document.getElementById('venue');
const guestsInput = document.getElementById('guests');
const cateringInput = document.getElementById('catering');
const colorPaletteInput = document.getElementById('colorPalette');
const resetBtn = document.getElementById('resetBtn');
const downloadBtn = document.getElementById('downloadBtn');
const zoomInBtn = document.getElementById('zoomIn');
const zoomOutBtn = document.getElementById('zoomOut');
const resetZoomBtn = document.getElementById('resetZoom');
const zoomLevelDisplay = document.getElementById('zoomLevel');
const nameXPosSlider = document.getElementById('nameXPos');
const nameXInput = document.getElementById('nameXInput');
const nameYPosSlider = document.getElementById('nameYPos');
const nameYInput = document.getElementById('nameYInput');
const nameSizeSlider = document.getElementById('nameSizeAdjust');
const nameSizeInput = document.getElementById('nameSizeInput');

const themeXPosSlider = document.getElementById('themeXPos');
const themeXInput = document.getElementById('themeXInput');
const themeYPosSlider = document.getElementById('themeYPos');
const themeYInput = document.getElementById('themeYInput');
const themeSizeSlider = document.getElementById('themeSizeAdjust');

// Performance optimization: Debounce render calls
let renderTimeout = null;
let renderFrameRequest = null;
function scheduleRender() {
    if (renderFrameRequest) {
        cancelAnimationFrame(renderFrameRequest);
    }
    renderFrameRequest = requestAnimationFrame(() => {
        renderCertificate();
        renderFrameRequest = null;
    });
}
const themeSizeInput = document.getElementById('themeSizeInput');

const venueXPosSlider = document.getElementById('venueXPos');
const venueXInput = document.getElementById('venueXInput');
const venueYPosSlider = document.getElementById('venueYPos');
const venueYInput = document.getElementById('venueYInput');
const venueSizeSlider = document.getElementById('venueSizeAdjust');
const venueSizeInput = document.getElementById('venueSizeInput');

const guestsXPosSlider = document.getElementById('guestsXPos');
const guestsXInput = document.getElementById('guestsXInput');
const guestsYPosSlider = document.getElementById('guestsYPos');
const guestsYInput = document.getElementById('guestsYInput');
const guestsSizeSlider = document.getElementById('guestsSizeAdjust');
const guestsSizeInput = document.getElementById('guestsSizeInput');

const cateringXPosSlider = document.getElementById('cateringTextXPos');
const cateringXInput = document.getElementById('cateringTextXInput');
const cateringYPosSlider = document.getElementById('cateringTextYPos');
const cateringYInput = document.getElementById('cateringTextYInput');
const cateringSizeSlider = document.getElementById('cateringTextSizeAdjust');
const cateringSizeInput = document.getElementById('cateringTextSizeInput');

const colorXPosSlider = document.getElementById('colorTextXPos');
const colorXInput = document.getElementById('colorTextXInput');
const colorYPosSlider = document.getElementById('colorTextYPos');
const colorYInput = document.getElementById('colorTextYInput');
const colorSizeSlider = document.getElementById('colorTextSizeAdjust');
const colorSizeInput = document.getElementById('colorTextSizeInput');

const resetPositionBtn = document.getElementById('resetPositionBtn');
const resetNameBtn = document.getElementById('resetNameBtn');
const resetThemeBtn = document.getElementById('resetThemeBtn');
const resetThemeImgBtn = document.getElementById('resetThemeImgBtn');
const resetThemeTextBtn = document.getElementById('resetThemeTextBtn');

const themeImgSizeSlider = document.getElementById('themeImgSize');
const themeImgSizeInput = document.getElementById('themeImgSizeInput');
const themeImgWidthSlider = document.getElementById('themeImgWidth');
const themeImgWidthInput = document.getElementById('themeImgWidthInput');

const themeTextXPosSlider = document.getElementById('themeTextXPos');
const themeTextXInput = document.getElementById('themeTextXInput');
const themeTextYPosSlider = document.getElementById('themeTextYPos');
const themeTextYInput = document.getElementById('themeTextYInput');
const themeTextSizeSlider = document.getElementById('themeTextSizeAdjust');
const themeTextSizeInput = document.getElementById('themeTextSizeInput');

const resetVenueBtn = document.getElementById('resetVenueBtn');
const resetGuestsBtn = document.getElementById('resetGuestsBtn');
const resetCateringBtn = document.getElementById('resetCateringTextBtn');
const resetCateringImgBtn = document.getElementById('resetCateringImgBtn');

const cateringImgSizeSlider = document.getElementById('cateringImgSize');
const cateringImgSizeInput = document.getElementById('cateringImgSizeInput');
const cateringImgWidthSlider = document.getElementById('cateringImgWidth');
const cateringImgWidthInput = document.getElementById('cateringImgWidthInput');
const resetColorBtn = document.getElementById('resetColorTextBtn');
const resetColorImgBtn = document.getElementById('resetColorImgBtn');

const colorImgSizeSlider = document.getElementById('colorImgSize');
const colorImgSizeInput = document.getElementById('colorImgSizeInput');
const colorImgWidthSlider = document.getElementById('colorImgWidth');
const colorImgWidthInput = document.getElementById('colorImgWidthInput');

const resetVenueImgBtn = document.getElementById('resetVenueImgBtn');

const venueImgXPosSlider = document.getElementById('venueImgXPos');
const venueImgXInput = document.getElementById('venueImgXInput');
const venueImgYPosSlider = document.getElementById('venueImgYPos');
const venueImgYInput = document.getElementById('venueImgYInput');
const venueImgSizeSlider = document.getElementById('venueImgSize');
const venueImgSizeInput = document.getElementById('venueImgSizeInput');
const venueImgWidthSlider = document.getElementById('venueImgWidth');
const venueImgWidthInput = document.getElementById('venueImgWidthInput');

const resetGuestsImgBtn = document.getElementById('resetGuestsImgBtn');

const guestsImgXPosSlider = document.getElementById('guestsImgXPos');
const guestsImgXInput = document.getElementById('guestsImgXInput');
const guestsImgYPosSlider = document.getElementById('guestsImgYPos');
const guestsImgYInput = document.getElementById('guestsImgYInput');
const guestsImgSizeSlider = document.getElementById('guestsImgSize');
const guestsImgSizeInput = document.getElementById('guestsImgSizeInput');
const guestsImgWidthSlider = document.getElementById('guestsImgWidth');
const guestsImgWidthInput = document.getElementById('guestsImgWidthInput');

// Image position controls
const imageXPosSlider = document.getElementById('imageXPos');
const imageXInput = document.getElementById('imageXInput');
const imageYPosSlider = document.getElementById('imageYPos');
const imageYInput = document.getElementById('imageYInput');
const imageSizeSlider = document.getElementById('imageSize');
const imageSizeInput = document.getElementById('imageSizeInput');
const imageWidthSlider = document.getElementById('imageWidth');
const imageWidthInput = document.getElementById('imageWidthInput');
const imageHeightSlider = document.getElementById('imageHeight');
const imageHeightInput = document.getElementById('imageHeightInput');
const imageCornerTRSlider = document.getElementById('imageCornerTR');
const imageCornerTRInput = document.getElementById('imageCornerTRInput');
const imageCornerBLSlider = document.getElementById('imageCornerBL');
const imageCornerBLInput = document.getElementById('imageCornerBLInput');
const resetImageBtn = document.getElementById('resetImageBtn');

// Image upload elements (file input removed, using camera only)
// const imageUpload = document.getElementById('imageUpload');
const uploadImageBtn = document.getElementById('uploadImageBtn');
const imagePreview = document.getElementById('imagePreview');
const previewImg = document.getElementById('previewImg');
const removeImageBtn = document.getElementById('removeImageBtn');

// Camera modal elements
const cameraModal = document.getElementById('cameraModal');
const cameraVideo = document.getElementById('cameraVideo');
const cameraCanvas = document.getElementById('cameraCanvas');
const captureBtn = document.getElementById('captureBtn');
const closeCameraBtn = document.getElementById('closeCameraBtn');

// Store uploaded image and video stream
let uploadedImage = null;
let themeImage = null;
let colorImage = null;
let cateringImage = null;
let venueImage = null;
let guestsImage = null;
let videoStream = null;

// Zoom variables
let zoomLevel = 0.4; // Default 40%
const zoomStep = 0.1;
const minZoom = 0.3;
const maxZoom = 3;

// Pan variables
let isPanning = false;
let startX = 0;
let startY = 0;
let translateX = 0;
let translateY = 0;

// Position adjustment variables (you can adjust these manually)
let imageXPosition = 0.2535;
let imageYPosition = 0.8409;
let imageSizeRatio = 0.586; // 58.6% of canvas width
let imageWidthRatio = 0.264; // 26.4% of canvas width
let imageHeightRatio = 0.197; // 19.7% of canvas width
let imageCornerTR = 0; // Top right corner radius in pixels
let imageCornerBL = 0; // Bottom left corner radius in pixels

// Template-specific default settings
const templateSettings = {
    template1: {
        imageXPosition: 0.2535,
        imageYPosition: 0.8409,
        imageSizeRatio: 0.586,
        imageWidthRatio: 0.264,
        imageHeightRatio: 0.197,
        imageCornerTR: 0,
        imageCornerBL: 0
    },
    template2: {
        imageXPosition: 0.2535,
        imageYPosition: 0.7461,
        imageSizeRatio: 0.586,
        imageWidthRatio: 0.264,
        imageHeightRatio: 0.197,
        imageCornerTR: 0,
        imageCornerBL: 0
    },
    template3: {
        imageXPosition: 0.2535,
        imageYPosition: 0.7414,
        imageSizeRatio: 0.5859,
        imageWidthRatio: 0.264,
        imageHeightRatio: 0.197,
        imageCornerTR: 0,
        imageCornerBL: 0
    }
};

let nameXPosition = 0.5; // 50% of canvas width
let nameYPosition = 0.166; // 16.6% of canvas height
let nameFontSizeRatio = 0.024; // 2.4% of canvas width

let themeXPosition = 0.7414;
let themeYPosition = 0.3092;
let themeFontSizeRatio = 0.021;
let themeImgSizeRatio = 0.284; // 28.4% of canvas width for theme image
let themeImgWidthRatio = 0.396; // Independent width control

// Theme text position (separate from image)
let themeTextXPosition = 0.8199; // 81.99% of canvas width for theme text
let themeTextYPosition = 0.2308; // 23.08% of canvas height for theme text
let themeTextFontSizeRatio = 0.0182; // 1.82% of canvas width

let venueXPosition = 0.81;
let venueYPosition = 0.4844;
let venueFontSizeRatio = 0.021;
let venueImgSizeRatio = 0.246; // 24.6% of canvas width for venue image
let venueImgWidthRatio = 0.396; // Independent width control

// Venue image position (separate from text)
let venueImgXPosition = 0.7414; // 74.14% of canvas width for venue image
let venueImgYPosition = 0.4569; // 45.69% of canvas height for venue image

// Venue text position (when image is shown)
let venueTextXPosition = 0.8405; // 84.05% of canvas width for venue text
let venueTextYPosition = 0.3915; // 39.15% of canvas height for venue text
let venueTextFontSizeRatio = 0.017; // 1.7% of canvas width

let guestsXPosition = 0.7698;
let guestsYPosition = 0.5798;
let guestsFontSizeRatio = 0.021;
let guestsImgSizeRatio = 0.20; // 20% of canvas width for guests image
let guestsImgWidthRatio = 0.396; // Independent width control

// Guests image position (separate from text)
let guestsImgXPosition = 0.7414; // 74.14% of canvas width for guests image
let guestsImgYPosition = 0.6026; // 60.26% of canvas height for guests image

// Guests text position (when image is shown)
let guestsTextXPosition = 0.7805; // 78.05% of canvas width for guests text
let guestsTextYPosition = 0.5268; // 52.68% of canvas height for guests text
let guestsTextFontSizeRatio = 0.02; // 2% of canvas width

let cateringXPosition = 0.7414;
let cateringYPosition = 0.7544;
let cateringFontSizeRatio = 0.021;
let cateringImgSizeRatio = 0.234; // 23.4% of canvas width for catering image
let cateringImgWidthRatio = 0.396; // Independent width control

// Catering text position (when image is shown)
let cateringTextXPosition = 0.8207; // 82.07% of canvas width for catering text
let cateringTextYPosition = 0.6881; // 68.81% of canvas height for catering text
let cateringTextFontSizeRatio = 0.02; // 2% of canvas width

let colorXPosition = 0.7414;
let colorYPosition = 0.892;
let colorFontSizeRatio = 0.021;
let colorImgSizeRatio = 0.243; // 24.3% of canvas width for color image
let colorImgWidthRatio = 0.396; // 39.6% Independent width control

// Color text position (when image is shown)
let colorTextXPosition = 0.7854; // 78.54% of canvas width for color text
let colorTextYPosition = 0.8223; // 82.23% of canvas height for color text
let colorTextFontSizeRatio = 0.018; // 1.8% of canvas width

// Load template image
const templateImg = new Image();

// Image upload functionality
uploadImageBtn.addEventListener('click', async () => {
    try {
        // Show loading indicator
        uploadImageBtn.disabled = true;
        uploadImageBtn.textContent = 'Opening Camera...';
        
        // Request camera access with optimized settings for faster startup
        videoStream = await navigator.mediaDevices.getUserMedia({ 
            video: { 
                facingMode: 'user',
                width: { ideal: 1280 }, // Lower resolution for faster processing
                height: { ideal: 720 },
                frameRate: { ideal: 30 } // Smooth video
            }
        });
        
        // Display video stream
        cameraVideo.srcObject = videoStream;
        
        // Wait for video to be ready before showing modal (feels faster)
        cameraVideo.onloadedmetadata = () => {
            cameraModal.style.display = 'flex';
            uploadImageBtn.disabled = false;
            uploadImageBtn.textContent = 'Upload Image';
        };
        
    } catch (error) {
        console.error('Error accessing camera:', error);
        alert('Unable to access camera. Please make sure you have granted camera permissions.');
        uploadImageBtn.disabled = false;
        uploadImageBtn.textContent = 'Upload Image';
    }
});

// Capture photo from camera
captureBtn.addEventListener('click', () => {
    // Disable button during capture
    captureBtn.disabled = true;
    captureBtn.textContent = 'Capturing...';
    
    // Set canvas size to match video (use smaller size for better performance)
    const maxWidth = 1920;
    const maxHeight = 1080;
    let width = cameraVideo.videoWidth;
    let height = cameraVideo.videoHeight;
    
    // Scale down if too large
    if (width > maxWidth || height > maxHeight) {
        const ratio = Math.min(maxWidth / width, maxHeight / height);
        width = width * ratio;
        height = height * ratio;
    }
    
    cameraCanvas.width = width;
    cameraCanvas.height = height;
    
    // Draw video frame to canvas with image smoothing for better quality
    const ctx = cameraCanvas.getContext('2d', { 
        alpha: false,
        willReadFrequently: false 
    });
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(cameraVideo, 0, 0, width, height);
    
    // Convert canvas to image with optimized compression
    const imageDataUrl = cameraCanvas.toDataURL('image/jpeg', 0.85);
    
    uploadedImage = new Image();
    uploadedImage.onload = () => {
        previewImg.src = imageDataUrl;
        imagePreview.style.display = 'block';
        renderCertificate();
        closeCameraModal();
        captureBtn.disabled = false;
        captureBtn.textContent = 'Capture Photo';
    };
    uploadedImage.src = imageDataUrl;
});

// Close camera modal
closeCameraBtn.addEventListener('click', () => {
    closeCameraModal();
});

function closeCameraModal() {
    // Stop video stream
    if (videoStream) {
        videoStream.getTracks().forEach(track => track.stop());
        videoStream = null;
    }
    cameraModal.style.display = 'none';
}

// File input removed - using camera only
/*
imageUpload.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            uploadedImage = new Image();
            uploadedImage.onload = () => {
                previewImg.src = event.target.result;
                imagePreview.style.display = 'block';
                renderCertificate();
            };
            uploadedImage.src = event.target.result;
        };
        reader.readAsDataURL(file);
    }
});
*/

removeImageBtn.addEventListener('click', () => {
    uploadedImage = null;
    imagePreview.style.display = 'none';
    previewImg.src = '';
    renderCertificate();
});

// Performance optimization: Cache canvas dimensions (will be set when template loads)
let canvasWidth = 0;
let canvasHeight = 0;

// Function to render certificate with current input values
function renderCertificate() {
    // Skip rendering if canvas hasn't been initialized yet
    if (!canvas.width || !canvas.height) {
        console.log('Canvas not ready yet, skipping render');
        return;
    }
    
    // Always use canvas dimensions directly instead of cached values
    const currentWidth = canvas.width;
    const currentHeight = canvas.height;
    
    // Clear canvas with fast method
    ctx.clearRect(0, 0, currentWidth, currentHeight);
    
    // Draw white background first
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, currentWidth, currentHeight);
    
    // Draw template image if loaded
    if (templateImg.complete && templateImg.naturalWidth > 0) {
        ctx.drawImage(templateImg, 0, 0, currentWidth, currentHeight);
    } else {
        console.warn('Template image not loaded yet');
    }
    
    // Draw uploaded image if exists
    if (uploadedImage) {
        // Use image size ratio combined with width and height ratios
        const sizeScale = imageSizeRatio / 0.476; // Pre-calculate scale
        const drawWidth = currentWidth * imageWidthRatio * sizeScale;
        const drawHeight = currentWidth * imageHeightRatio * sizeScale;
        const imgX = (currentWidth * imageXPosition) - (drawWidth * 0.5);
        const imgY = (currentHeight * imageYPosition) - (drawHeight * 0.5);
        
        // Draw image with custom corner radius (top-right and bottom-left only)
        ctx.save();
        ctx.beginPath();
        
        // Create path with custom corners
        // Start at top-left (no radius)
        ctx.moveTo(imgX, imgY);
        
        // Top edge to top-right corner (with radius)
        const topRightX = imgX + drawWidth - imageCornerTR;
        const topRightEndX = imgX + drawWidth;
        const topRightEndY = imgY + imageCornerTR;
        ctx.lineTo(topRightX, imgY);
        ctx.quadraticCurveTo(topRightEndX, imgY, topRightEndX, topRightEndY);
        
        // Right edge
        const bottomY = imgY + drawHeight;
        ctx.lineTo(topRightEndX, bottomY);
        
        // Bottom edge to bottom-left corner (with radius)
        const bottomLeftX = imgX + imageCornerBL;
        const bottomLeftY = bottomY - imageCornerBL;
        ctx.lineTo(bottomLeftX, bottomY);
        ctx.quadraticCurveTo(imgX, bottomY, imgX, bottomLeftY);
        
        // Left edge back to start
        ctx.lineTo(imgX, imgY);
        ctx.closePath();
        
        ctx.clip();
        ctx.drawImage(uploadedImage, imgX, imgY, drawWidth, drawHeight);
        ctx.restore();
        
        // Add border with same custom corners
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 3;
        ctx.beginPath();
        
        // Create border path with custom corners
        ctx.moveTo(imgX, imgY);
        ctx.lineTo(imgX + drawWidth - imageCornerTR, imgY);
        ctx.quadraticCurveTo(imgX + drawWidth, imgY, imgX + drawWidth, imgY + imageCornerTR);
        ctx.lineTo(imgX + drawWidth, imgY + drawHeight);
        ctx.lineTo(imgX + imageCornerBL, imgY + drawHeight);
        ctx.quadraticCurveTo(imgX, imgY + drawHeight, imgX, imgY + drawHeight - imageCornerBL);
        ctx.lineTo(imgX, imgY);
        ctx.closePath();
        
        ctx.stroke();
    }
    
    // Set text properties
    ctx.textAlign = 'center';
    ctx.fillStyle = '#000000';
    
    // Get canvas dimensions for positioning
    const centerX = canvas.width / 2;
    const canvasHeight = canvas.height;
    
    // Draw bride and groom names - positioned to overlay "name here" on template
    const brideName = brideNameInput.value || '';
    const groomName = groomNameInput.value || '';
    const coupleNames = `${brideName} & ${groomName}`.toUpperCase();
    
    // Calculate font size and position based on adjustable ratios
    const nameFontSize = canvas.width * nameFontSizeRatio;
    ctx.font = `italic ${nameFontSize}px 'Brush Script MT', 'Agrandir', cursive, sans-serif`;
    ctx.fillStyle = '#666666'; // Grey color
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    // Position based on adjustable values
    const nameX = canvas.width * nameXPosition;
    const nameY = canvas.height * nameYPosition;
    ctx.fillText(coupleNames, nameX, nameY);
    
    // Debug: Draw a small circle at the position to help with alignment
    if (coupleNames.trim()) {
        ctx.fillStyle = 'rgba(255, 0, 0, 0.3)';
        ctx.beginPath();
        ctx.arc(nameX, nameY, 5, 0, 2 * Math.PI);
        ctx.fill();
    }
    
    // Draw theme
    const themeValue = themeInput.value || '';
    const theme = themeValue.toUpperCase();
    
    // Define theme colors
    const themeColorMap = {
        'Classic': '#1a1a1a',      // Black
        'Rustic': '#8B4513',       // Saddle Brown
        'Modern': '#2C3E50',       // Dark Blue-Grey
        'Vintage': '#704214',      // Brown
        'Boho': '#D2691E',         // Chocolate
        'Garden': '#228B22'        // Forest Green
    };
    
    // Define color palette colors
    const colorPaletteMap = {
        'White': '#2C2C2C',           // Dark grey for readability on white
        'Gold': '#B8860B',            // Dark goldenrod
        'Light Green': '#2E7D32',     // Dark green
        'Ivory/Champagne': '#8B7355', // Tan/Brown
        'Light Pink': '#C2185B',      // Deep pink
        'Dark Green': '#1B5E20',      // Very dark green
        'Light Blue': '#1565C0',      // Dark blue
        'Dark Blue': '#0D47A1'        // Very dark blue
    };
    
    // Get the selected color palette color
    const selectedColorPalette = colorPaletteInput.value;
    const paletteColor = colorPaletteMap[selectedColorPalette] || '#2C2C2C';
    
    if (themeImage) {
        // Draw theme image
        const themeImgWidth = canvas.width * themeImgWidthRatio;
        const themeImgHeight = canvas.width * themeImgSizeRatio * (themeImage.height / themeImage.width);
        const themeX = canvas.width * themeXPosition - (themeImgWidth / 2);
        const themeY = canvas.height * themeYPosition - (themeImgHeight / 2);
        
        ctx.drawImage(themeImage, themeX, themeY, themeImgWidth, themeImgHeight);
        
        // Also draw theme text with theme-specific color (using separate text position)
        if (theme) {
            const themeFontSize = canvas.width * themeTextFontSizeRatio;
            ctx.font = `${themeFontSize}px "Playfair Display", "Georgia", serif`;
            ctx.fillStyle = themeColorMap[themeValue] || '#2C2C2C';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            const textX = canvas.width * themeTextXPosition;
            const textY = canvas.height * themeTextYPosition;
            ctx.fillText(theme, textX, textY);
        }
    } else if (theme) {
        // Draw theme text if no image
        const themeFontSize = canvas.width * themeFontSizeRatio;
        ctx.font = `${themeFontSize}px "Playfair Display", "Georgia", serif`;
        ctx.fillStyle = themeColorMap[themeValue] || '#2C2C2C';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const themeX = canvas.width * themeXPosition;
        const themeY = canvas.height * themeYPosition;
        ctx.fillText(theme, themeX, themeY);
    }
    
    // Draw venue
    const venue = (venueInput.value || '').toUpperCase();
    if (venueImage) {
        // Draw venue image
        const venueImgWidth = canvas.width * venueImgWidthRatio;
        const venueImgHeight = canvas.width * venueImgSizeRatio * (venueImage.height / venueImage.width);
        const venueX = canvas.width * venueImgXPosition - (venueImgWidth / 2);
        const venueY = canvas.height * venueImgYPosition - (venueImgHeight / 2);
        
        ctx.drawImage(venueImage, venueX, venueY, venueImgWidth, venueImgHeight);
        
        // Also draw venue text
        if (venue) {
            const venueFontSize = canvas.width * venueTextFontSizeRatio;
            ctx.font = `${venueFontSize}px "Playfair Display", "Georgia", serif`;
            ctx.fillStyle = paletteColor;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            const textX = canvas.width * venueTextXPosition;
            const textY = canvas.height * venueTextYPosition;
            ctx.fillText(venue, textX, textY);
        }
    } else if (venue) {
        // Draw venue text if no image
        const venueFontSize = canvas.width * venueFontSizeRatio;
        ctx.font = `${venueFontSize}px "Playfair Display", "Georgia", serif`;
        ctx.fillStyle = paletteColor;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const venueX = canvas.width * venueXPosition;
        const venueY = canvas.height * venueYPosition;
        ctx.fillText(venue, venueX, venueY);
    }
    
    // Draw number of guests
    const guests = guestsInput.value || '';
    if (guestsImage) {
        // Draw guests image
        const guestsImgWidth = canvas.width * guestsImgWidthRatio;
        const guestsImgHeight = canvas.width * guestsImgSizeRatio * (guestsImage.height / guestsImage.width);
        const guestsX = canvas.width * guestsImgXPosition - (guestsImgWidth / 2);
        const guestsY = canvas.height * guestsImgYPosition - (guestsImgHeight / 2);
        
        ctx.drawImage(guestsImage, guestsX, guestsY, guestsImgWidth, guestsImgHeight);
        
        // Also draw guests text
        if (guests) {
            const guestsFontSize = canvas.width * guestsTextFontSizeRatio;
            ctx.font = `${guestsFontSize}px "Playfair Display", "Georgia", serif`;
            ctx.fillStyle = paletteColor;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            const textX = canvas.width * guestsTextXPosition;
            const textY = canvas.height * guestsTextYPosition;
            ctx.fillText(guests, textX, textY);
        }
    } else if (guests) {
        // Draw guests text if no image
        const guestsFontSize = canvas.width * guestsFontSizeRatio;
        ctx.font = `${guestsFontSize}px "Playfair Display", "Georgia", serif`;
        ctx.fillStyle = paletteColor;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const guestsX = canvas.width * guestsXPosition;
        const guestsY = canvas.height * guestsYPosition;
        ctx.fillText(guests, guestsX, guestsY);
    }
    
    // Draw catering service
    const catering = (cateringInput.value || '').toUpperCase();
    if (cateringImage) {
        // Draw catering image
        const cateringImgWidth = canvas.width * cateringImgWidthRatio;
        const cateringImgHeight = canvas.width * cateringImgSizeRatio * (cateringImage.height / cateringImage.width);
        const cateringX = canvas.width * cateringXPosition - (cateringImgWidth / 2);
        const cateringY = canvas.height * cateringYPosition - (cateringImgHeight / 2);
        
        ctx.drawImage(cateringImage, cateringX, cateringY, cateringImgWidth, cateringImgHeight);
        
        // Also draw catering text
        if (catering) {
            const cateringFontSize = canvas.width * cateringTextFontSizeRatio;
            ctx.font = `${cateringFontSize}px "Playfair Display", "Georgia", serif`;
            ctx.fillStyle = paletteColor;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            const textX = canvas.width * cateringTextXPosition;
            const textY = canvas.height * cateringTextYPosition;
            ctx.fillText(catering, textX, textY);
        }
    } else if (catering) {
        // Draw catering text if no image
        const cateringFontSize = canvas.width * cateringFontSizeRatio;
        ctx.font = `${cateringFontSize}px "Playfair Display", "Georgia", serif`;
        ctx.fillStyle = paletteColor;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const cateringX = canvas.width * cateringXPosition;
        const cateringY = canvas.height * cateringYPosition;
        ctx.fillText(catering, cateringX, cateringY);
    }
    
    // Draw color palette
    const colorPalette = (colorPaletteInput.value || '').toUpperCase();
    if (colorImage) {
        // Draw color image
        const colorImgWidth = canvas.width * colorImgWidthRatio;
        const colorImgHeight = canvas.width * colorImgSizeRatio * (colorImage.height / colorImage.width);
        const colorX = canvas.width * colorXPosition - (colorImgWidth / 2);
        const colorY = canvas.height * colorYPosition - (colorImgHeight / 2);
        
        ctx.drawImage(colorImage, colorX, colorY, colorImgWidth, colorImgHeight);
        
        // Also draw color text
        if (colorPalette) {
            const colorFontSize = canvas.width * colorTextFontSizeRatio;
            ctx.font = `${colorFontSize}px "Playfair Display", "Georgia", serif`;
            ctx.fillStyle = paletteColor;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            const textX = canvas.width * colorTextXPosition;
            const textY = canvas.height * colorTextYPosition;
            ctx.fillText(colorPalette, textX, textY);
        }
    } else if (colorPalette) {
        // Draw color text if no image
        const colorFontSize = canvas.width * colorFontSizeRatio;
        ctx.font = `${colorFontSize}px "Playfair Display", "Georgia", serif`;
        ctx.fillStyle = paletteColor;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const colorX = canvas.width * colorXPosition;
        const colorY = canvas.height * colorYPosition;
        ctx.fillText(colorPalette, colorX, colorY);
    }
}

// Helper function to wrap text
function wrapText(context, text, x, y, maxWidth, lineHeight) {
    const words = text.split(' ');
    let line = '';
    let lines = [];
    
    for (let i = 0; i < words.length; i++) {
        const testLine = line + words[i] + ' ';
        const metrics = context.measureText(testLine);
        const testWidth = metrics.width;
        
        if (testWidth > maxWidth && i > 0) {
            lines.push(line);
            line = words[i] + ' ';
        } else {
            line = testLine;
        }
    }
    lines.push(line);
    
    // Center the text block vertically
    const startY = y - (lines.length - 1) * lineHeight / 2;
    
    lines.forEach((line, index) => {
        context.fillText(line.trim(), x, startY + (index * lineHeight));
    });
}

// Add event listeners for real-time updates
brideNameInput.addEventListener('input', scheduleRender);
groomNameInput.addEventListener('input', scheduleRender);
themeInput.addEventListener('change', () => {
    // Load theme-specific image when theme changes
    const themeImageMap = {
        'Minimalist and Muted': 'theme/minimalist.jpg',
        'Coffee': 'theme/coffee.jpeg',
        'Rustic Autumn Colors': 'theme/rustic.jpeg',
        'Classic Greenery': 'theme/greenery.jpeg',
        'Fresh Colors and Fruits': 'theme/fruits.jpeg',
        'Modern Filipiniana': 'theme/filipiniana.jpeg'
    };
    
    const selectedTheme = themeInput.value;
    if (selectedTheme && themeImageMap[selectedTheme]) {
        const imagePath = themeImageMap[selectedTheme];
        
        // Load the theme image (separate from camera photo)
        themeImage = new Image();
        themeImage.onload = () => {
            renderCertificate();
        };
        themeImage.onerror = () => {
            console.error(`Failed to load theme image: ${imagePath}`);
            alert(`Could not load theme image: ${imagePath}. Please make sure the file exists in the theme folder.`);
            themeImage = null;
        };
        themeImage.src = imagePath;
    } else {
        // Clear theme image if no theme selected
        themeImage = null;
        renderCertificate();
    }
});
venueInput.addEventListener('input', scheduleRender);
guestsInput.addEventListener('input', scheduleRender);
cateringInput.addEventListener('change', () => {
    // Load catering-specific image when catering changes
    const cateringImageMap = {
        'Plated Dinner': 'Catering/plated.png',
        'Buffet': 'Catering/buffet.jpeg',
        'Food Stations': 'Catering/food_station.jpg',
        'Cocktail Style': 'Catering/cocktail.png',
        'Food Trucks': 'Catering/food_truck.jpg'
    };
    
    const selectedCatering = cateringInput.value;
    if (selectedCatering && cateringImageMap[selectedCatering]) {
        const imagePath = cateringImageMap[selectedCatering];
        
        // Load the catering image (separate from camera photo, theme, and color)
        cateringImage = new Image();
        cateringImage.onload = () => {
            renderCertificate();
        };
        cateringImage.onerror = () => {
            console.error(`Failed to load catering image: ${imagePath}`);
            alert(`Could not load catering image: ${imagePath}. Please make sure the file exists.`);
            cateringImage = null;
        };
        cateringImage.src = imagePath;
    } else {
        // Clear catering image if no catering selected
        cateringImage = null;
        renderCertificate();
    }
});
colorPaletteInput.addEventListener('change', () => {
    // Load color-specific image when color palette changes
    const colorImageMap = {
        'White': 'Color/white.png',
        'Gold': 'Color/gold.png',
        'Light Green': 'Color/light_green.png',
        'Ivory/Champagne': 'Color/champagne.png',
        'Light Pink': 'Color/light_pink.png',
        'Dark Green': 'Color/dark_green.png',
        'Light Blue': 'Color/light_blue.png',
        'Dark Blue': 'Color/dark_blue.png'
    };
    
    const selectedColor = colorPaletteInput.value;
    if (selectedColor && colorImageMap[selectedColor]) {
        const imagePath = colorImageMap[selectedColor];
        
        // Load the color image (separate from camera photo and theme)
        colorImage = new Image();
        colorImage.onload = () => {
            renderCertificate();
        };
        colorImage.onerror = () => {
            console.error(`Failed to load color image: ${imagePath}`);
            alert(`Could not load color image: ${imagePath}. Please make sure the file exists.`);
            colorImage = null;
        };
        colorImage.src = imagePath;
    } else {
        // Clear color image if no color selected
        colorImage = null;
        renderCertificate();
    }
});

venueInput.addEventListener('change', () => {
    // Load venue-specific image when venue changes
    const venueImageMap = {
        'Garden': 'reception/garden.png',
        'Events Venues': 'reception/venue.png',
        'Hotel Ballrooms': 'reception/Ballroom.jpg',
        'Clubhouses': 'reception/clubhouse.png',
        'Banquet Halls': 'reception/banquet.png'
    };
    
    const selectedVenue = venueInput.value;
    if (selectedVenue && venueImageMap[selectedVenue]) {
        const imagePath = venueImageMap[selectedVenue];
        
        // Load the venue image
        venueImage = new Image();
        venueImage.onload = () => {
            renderCertificate();
        };
        venueImage.onerror = () => {
            console.error(`Failed to load venue image: ${imagePath}`);
            alert(`Could not load venue image: ${imagePath}. Please make sure the file exists.`);
            venueImage = null;
        };
        venueImage.src = imagePath;
    } else {
        // Clear venue image if no venue selected
        venueImage = null;
        renderCertificate();
    }
});

guestsInput.addEventListener('change', () => {
    // Load guests-specific image when guest range changes
    const guestsImageMap = {
        '10-50': 'guessts/10-50.png',
        '50-100': 'guessts/50-100.png',
        '100-150': 'guessts/100-150.png',
        '150-200': 'guessts/150-200.png'
    };
    
    const selectedGuests = guestsInput.value;
    if (selectedGuests && guestsImageMap[selectedGuests]) {
        const imagePath = guestsImageMap[selectedGuests];
        
        // Load the guests image
        guestsImage = new Image();
        guestsImage.onload = () => {
            renderCertificate();
        };
        guestsImage.onerror = () => {
            console.error(`Failed to load guests image: ${imagePath}`);
            alert(`Could not load guests image: ${imagePath}. Please make sure the file exists.`);
            guestsImage = null;
        };
        guestsImage.src = imagePath;
    } else {
        // Clear guests image if no guests selected
        guestsImage = null;
        renderCertificate();
    }
});

// Tab switching functionality
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all tabs
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));
        
        // Add active class to clicked tab
        button.classList.add('active');
        const tabId = button.getAttribute('data-tab');
        document.getElementById(`${tabId}-tab`).classList.add('active');
    });
});

// Collapsible sections functionality
const collapsibleHeaders = document.querySelectorAll('.collapsible');

collapsibleHeaders.forEach(header => {
    header.addEventListener('click', () => {
        const targetId = header.getAttribute('data-target');
        const content = document.getElementById(targetId);
        const icon = header.querySelector('.toggle-icon');
        
        // Toggle active class on header
        header.classList.toggle('active');
        
        // Toggle collapsed class on content
        content.classList.toggle('collapsed');
        
        // Update icon
        if (content.classList.contains('collapsed')) {
            icon.textContent = '+';
        } else {
            icon.textContent = '−';
        }
    });
});

// Image position listeners
imageXPosSlider.addEventListener('input', (e) => { imageXPosition = e.target.value / 100; imageXInput.value = e.target.value; renderCertificate(); });
imageXInput.addEventListener('input', (e) => { let v = Math.max(0, Math.min(100, parseFloat(e.target.value) || 0)); imageXPosition = v / 100; imageXPosSlider.value = v; renderCertificate(); });
imageYPosSlider.addEventListener('input', (e) => { imageYPosition = e.target.value / 100; imageYInput.value = e.target.value; renderCertificate(); });
imageYInput.addEventListener('input', (e) => { let v = Math.max(0, Math.min(100, parseFloat(e.target.value) || 0)); imageYPosition = v / 100; imageYPosSlider.value = v; renderCertificate(); });
imageSizeSlider.addEventListener('input', (e) => { imageSizeRatio = e.target.value / 100; imageSizeInput.value = e.target.value; renderCertificate(); });
imageSizeInput.addEventListener('input', (e) => { let v = Math.max(5, Math.min(100, parseFloat(e.target.value) || 5)); imageSizeRatio = v / 100; imageSizeSlider.value = v; renderCertificate(); });

// Image width listeners
imageWidthSlider.addEventListener('input', (e) => { imageWidthRatio = e.target.value / 100; imageWidthInput.value = e.target.value; renderCertificate(); });
imageWidthInput.addEventListener('input', (e) => { let v = Math.max(5, Math.min(100, parseFloat(e.target.value) || 5)); imageWidthRatio = v / 100; imageWidthSlider.value = v; renderCertificate(); });

// Image height listeners
imageHeightSlider.addEventListener('input', (e) => { imageHeightRatio = e.target.value / 100; imageHeightInput.value = e.target.value; renderCertificate(); });
imageHeightInput.addEventListener('input', (e) => { let v = Math.max(5, Math.min(100, parseFloat(e.target.value) || 5)); imageHeightRatio = v / 100; imageHeightSlider.value = v; renderCertificate(); });

// Image corner radius listeners
imageCornerTRSlider.addEventListener('input', (e) => { imageCornerTR = parseFloat(e.target.value); imageCornerTRInput.value = e.target.value; renderCertificate(); });
imageCornerTRInput.addEventListener('input', (e) => { let v = Math.max(0, Math.min(100, parseFloat(e.target.value) || 0)); imageCornerTR = v; imageCornerTRSlider.value = v; renderCertificate(); });
imageCornerBLSlider.addEventListener('input', (e) => { imageCornerBL = parseFloat(e.target.value); imageCornerBLInput.value = e.target.value; renderCertificate(); });
imageCornerBLInput.addEventListener('input', (e) => { let v = Math.max(0, Math.min(100, parseFloat(e.target.value) || 0)); imageCornerBL = v; imageCornerBLSlider.value = v; renderCertificate(); });

// Name position listeners - Slider changes
nameXPosSlider.addEventListener('input', (e) => {
    const value = e.target.value;
    nameXPosition = value / 100;
    nameXInput.value = value;
    renderCertificate();
});

nameYPosSlider.addEventListener('input', (e) => {
    const value = e.target.value;
    nameYPosition = value / 100;
    nameYInput.value = value;
    renderCertificate();
});

nameSizeSlider.addEventListener('input', (e) => {
    const value = e.target.value;
    nameFontSizeRatio = value / 100;
    nameSizeInput.value = value;
    renderCertificate();
});

// Position adjustment listeners - Input field changes
nameXInput.addEventListener('input', (e) => {
    let value = parseFloat(e.target.value);
    if (isNaN(value)) return;
    value = Math.max(0, Math.min(100, value)); // Clamp between 0-100
    nameXPosition = value / 100;
    nameXPosSlider.value = value;
    renderCertificate();
});

nameYInput.addEventListener('input', (e) => {
    let value = parseFloat(e.target.value);
    if (isNaN(value)) return;
    value = Math.max(0, Math.min(100, value)); // Clamp between 0-100
    nameYPosition = value / 100;
    nameYPosSlider.value = value;
    renderCertificate();
});

nameSizeInput.addEventListener('input', (e) => {
    let value = parseFloat(e.target.value);
    if (isNaN(value)) return;
    value = Math.max(0.5, Math.min(10, value)); // Clamp between 0.5-10
    nameFontSizeRatio = value / 100;
    nameSizeSlider.value = value;
    renderCertificate();
});

// Theme position listeners
themeXPosSlider.addEventListener('input', (e) => { themeXPosition = e.target.value / 100; themeXInput.value = e.target.value; renderCertificate(); });
themeXInput.addEventListener('input', (e) => { let v = Math.max(0, Math.min(100, parseFloat(e.target.value) || 0)); themeXPosition = v / 100; themeXPosSlider.value = v; renderCertificate(); });
themeYPosSlider.addEventListener('input', (e) => { themeYPosition = e.target.value / 100; themeYInput.value = e.target.value; renderCertificate(); });
themeYInput.addEventListener('input', (e) => { let v = Math.max(0, Math.min(100, parseFloat(e.target.value) || 0)); themeYPosition = v / 100; themeYPosSlider.value = v; renderCertificate(); });
if (themeSizeSlider && themeSizeInput) {
    themeSizeSlider.addEventListener('input', (e) => { themeFontSizeRatio = e.target.value / 100; themeSizeInput.value = e.target.value; renderCertificate(); });
    themeSizeInput.addEventListener('input', (e) => { let v = Math.max(0.5, Math.min(10, parseFloat(e.target.value) || 0.5)); themeFontSizeRatio = v / 100; themeSizeSlider.value = v; renderCertificate(); });
}

// Theme image size listener
themeImgSizeSlider.addEventListener('input', (e) => { themeImgSizeRatio = e.target.value / 100; themeImgSizeInput.value = e.target.value; renderCertificate(); });
themeImgSizeInput.addEventListener('input', (e) => { let v = Math.max(5, Math.min(50, parseFloat(e.target.value) || 5)); themeImgSizeRatio = v / 100; themeImgSizeSlider.value = v; renderCertificate(); });

// Theme image width listener
themeImgWidthSlider.addEventListener('input', (e) => { themeImgWidthRatio = e.target.value / 100; themeImgWidthInput.value = e.target.value; renderCertificate(); });
themeImgWidthInput.addEventListener('input', (e) => { let v = Math.max(5, Math.min(50, parseFloat(e.target.value) || 5)); themeImgWidthRatio = v / 100; themeImgWidthSlider.value = v; renderCertificate(); });

// Theme text position listeners
themeTextXPosSlider.addEventListener('input', (e) => { themeTextXPosition = e.target.value / 100; themeTextXInput.value = e.target.value; renderCertificate(); });
themeTextXInput.addEventListener('input', (e) => { let v = Math.max(0, Math.min(100, parseFloat(e.target.value) || 0)); themeTextXPosition = v / 100; themeTextXPosSlider.value = v; renderCertificate(); });
themeTextYPosSlider.addEventListener('input', (e) => { themeTextYPosition = e.target.value / 100; themeTextYInput.value = e.target.value; renderCertificate(); });
themeTextYInput.addEventListener('input', (e) => { let v = Math.max(0, Math.min(100, parseFloat(e.target.value) || 0)); themeTextYPosition = v / 100; themeTextYPosSlider.value = v; renderCertificate(); });
themeTextSizeSlider.addEventListener('input', (e) => { themeTextFontSizeRatio = e.target.value / 100; themeTextSizeInput.value = e.target.value; renderCertificate(); });
themeTextSizeInput.addEventListener('input', (e) => { let v = Math.max(0.5, Math.min(10, parseFloat(e.target.value) || 0.5)); themeTextFontSizeRatio = v / 100; themeTextSizeSlider.value = v; renderCertificate(); });

// Venue position listeners
venueXPosSlider.addEventListener('input', (e) => { venueTextXPosition = e.target.value / 100; venueXInput.value = e.target.value; renderCertificate(); });
venueXInput.addEventListener('input', (e) => { let v = Math.max(0, Math.min(100, parseFloat(e.target.value) || 0)); venueTextXPosition = v / 100; venueXPosSlider.value = v; renderCertificate(); });
venueYPosSlider.addEventListener('input', (e) => { venueTextYPosition = e.target.value / 100; venueYInput.value = e.target.value; renderCertificate(); });
venueYInput.addEventListener('input', (e) => { let v = Math.max(0, Math.min(100, parseFloat(e.target.value) || 0)); venueTextYPosition = v / 100; venueYPosSlider.value = v; renderCertificate(); });
venueSizeSlider.addEventListener('input', (e) => { venueTextFontSizeRatio = e.target.value / 100; venueSizeInput.value = e.target.value; renderCertificate(); });
venueSizeInput.addEventListener('input', (e) => { let v = Math.max(0.5, Math.min(10, parseFloat(e.target.value) || 0.5)); venueTextFontSizeRatio = v / 100; venueSizeSlider.value = v; renderCertificate(); });

// Guests position listeners
guestsXPosSlider.addEventListener('input', (e) => { guestsTextXPosition = e.target.value / 100; guestsXInput.value = e.target.value; renderCertificate(); });
guestsXInput.addEventListener('input', (e) => { let v = Math.max(0, Math.min(100, parseFloat(e.target.value) || 0)); guestsTextXPosition = v / 100; guestsXPosSlider.value = v; renderCertificate(); });
guestsYPosSlider.addEventListener('input', (e) => { guestsTextYPosition = e.target.value / 100; guestsYInput.value = e.target.value; renderCertificate(); });
guestsYInput.addEventListener('input', (e) => { let v = Math.max(0, Math.min(100, parseFloat(e.target.value) || 0)); guestsTextYPosition = v / 100; guestsYPosSlider.value = v; renderCertificate(); });
guestsSizeSlider.addEventListener('input', (e) => { guestsTextFontSizeRatio = e.target.value / 100; guestsSizeInput.value = e.target.value; renderCertificate(); });
guestsSizeInput.addEventListener('input', (e) => { let v = Math.max(0.5, Math.min(10, parseFloat(e.target.value) || 0.5)); guestsTextFontSizeRatio = v / 100; guestsSizeSlider.value = v; renderCertificate(); });

// Catering position listeners
cateringXPosSlider.addEventListener('input', (e) => { cateringTextXPosition = e.target.value / 100; cateringXInput.value = e.target.value; renderCertificate(); });
cateringXInput.addEventListener('input', (e) => { let v = Math.max(0, Math.min(100, parseFloat(e.target.value) || 0)); cateringTextXPosition = v / 100; cateringXPosSlider.value = v; renderCertificate(); });
cateringYPosSlider.addEventListener('input', (e) => { cateringTextYPosition = e.target.value / 100; cateringYInput.value = e.target.value; renderCertificate(); });
cateringYInput.addEventListener('input', (e) => { let v = Math.max(0, Math.min(100, parseFloat(e.target.value) || 0)); cateringTextYPosition = v / 100; cateringYPosSlider.value = v; renderCertificate(); });
cateringSizeSlider.addEventListener('input', (e) => { cateringTextFontSizeRatio = e.target.value / 100; cateringSizeInput.value = e.target.value; renderCertificate(); });
cateringSizeInput.addEventListener('input', (e) => { let v = Math.max(0.5, Math.min(10, parseFloat(e.target.value) || 0.5)); cateringTextFontSizeRatio = v / 100; cateringSizeSlider.value = v; renderCertificate(); });

// Catering image size listener
cateringImgSizeSlider.addEventListener('input', (e) => { cateringImgSizeRatio = e.target.value / 100; cateringImgSizeInput.value = e.target.value; renderCertificate(); });
cateringImgSizeInput.addEventListener('input', (e) => { let v = Math.max(5, Math.min(50, parseFloat(e.target.value) || 5)); cateringImgSizeRatio = v / 100; cateringImgSizeSlider.value = v; renderCertificate(); });

// Catering image width listener
cateringImgWidthSlider.addEventListener('input', (e) => { cateringImgWidthRatio = e.target.value / 100; cateringImgWidthInput.value = e.target.value; renderCertificate(); });
cateringImgWidthInput.addEventListener('input', (e) => { let v = Math.max(5, Math.min(50, parseFloat(e.target.value) || 5)); cateringImgWidthRatio = v / 100; cateringImgWidthSlider.value = v; renderCertificate(); });

// Color palette position listeners
colorXPosSlider.addEventListener('input', (e) => { colorTextXPosition = e.target.value / 100; colorXInput.value = e.target.value; renderCertificate(); });
colorXInput.addEventListener('input', (e) => { let v = Math.max(0, Math.min(100, parseFloat(e.target.value) || 0)); colorTextXPosition = v / 100; colorXPosSlider.value = v; renderCertificate(); });
colorYPosSlider.addEventListener('input', (e) => { colorTextYPosition = e.target.value / 100; colorYInput.value = e.target.value; renderCertificate(); });
colorYInput.addEventListener('input', (e) => { let v = Math.max(0, Math.min(100, parseFloat(e.target.value) || 0)); colorTextYPosition = v / 100; colorYPosSlider.value = v; renderCertificate(); });
colorSizeSlider.addEventListener('input', (e) => { colorTextFontSizeRatio = e.target.value / 100; colorSizeInput.value = e.target.value; renderCertificate(); });
colorSizeInput.addEventListener('input', (e) => { let v = Math.max(0.5, Math.min(10, parseFloat(e.target.value) || 0.5)); colorTextFontSizeRatio = v / 100; colorSizeSlider.value = v; renderCertificate(); });

// Color image size listener
colorImgSizeSlider.addEventListener('input', (e) => { colorImgSizeRatio = e.target.value / 100; colorImgSizeInput.value = e.target.value; renderCertificate(); });
colorImgSizeInput.addEventListener('input', (e) => { let v = Math.max(5, Math.min(50, parseFloat(e.target.value) || 5)); colorImgSizeRatio = v / 100; colorImgSizeSlider.value = v; renderCertificate(); });

// Color image width listener
colorImgWidthSlider.addEventListener('input', (e) => { colorImgWidthRatio = e.target.value / 100; colorImgWidthInput.value = e.target.value; renderCertificate(); });
colorImgWidthInput.addEventListener('input', (e) => { let v = Math.max(5, Math.min(50, parseFloat(e.target.value) || 5)); colorImgWidthRatio = v / 100; colorImgWidthSlider.value = v; renderCertificate(); });

// Venue image position listeners
venueImgXPosSlider.addEventListener('input', (e) => { venueImgXPosition = e.target.value / 100; venueImgXInput.value = e.target.value; renderCertificate(); });
venueImgXInput.addEventListener('input', (e) => { let v = Math.max(0, Math.min(100, parseFloat(e.target.value) || 0)); venueImgXPosition = v / 100; venueImgXPosSlider.value = v; renderCertificate(); });
venueImgYPosSlider.addEventListener('input', (e) => { venueImgYPosition = e.target.value / 100; venueImgYInput.value = e.target.value; renderCertificate(); });
venueImgYInput.addEventListener('input', (e) => { let v = Math.max(0, Math.min(100, parseFloat(e.target.value) || 0)); venueImgYPosition = v / 100; venueImgYPosSlider.value = v; renderCertificate(); });

// Venue image size listener
venueImgSizeSlider.addEventListener('input', (e) => { venueImgSizeRatio = e.target.value / 100; venueImgSizeInput.value = e.target.value; renderCertificate(); });
venueImgSizeInput.addEventListener('input', (e) => { let v = Math.max(5, Math.min(50, parseFloat(e.target.value) || 5)); venueImgSizeRatio = v / 100; venueImgSizeSlider.value = v; renderCertificate(); });

// Venue image width listener
venueImgWidthSlider.addEventListener('input', (e) => { venueImgWidthRatio = e.target.value / 100; venueImgWidthInput.value = e.target.value; renderCertificate(); });
venueImgWidthInput.addEventListener('input', (e) => { let v = Math.max(5, Math.min(50, parseFloat(e.target.value) || 5)); venueImgWidthRatio = v / 100; venueImgWidthSlider.value = v; renderCertificate(); });

// Guests image position listeners
guestsImgXPosSlider.addEventListener('input', (e) => { guestsImgXPosition = e.target.value / 100; guestsImgXInput.value = e.target.value; renderCertificate(); });
guestsImgXInput.addEventListener('input', (e) => { let v = Math.max(0, Math.min(100, parseFloat(e.target.value) || 0)); guestsImgXPosition = v / 100; guestsImgXPosSlider.value = v; renderCertificate(); });
guestsImgYPosSlider.addEventListener('input', (e) => { guestsImgYPosition = e.target.value / 100; guestsImgYInput.value = e.target.value; renderCertificate(); });
guestsImgYInput.addEventListener('input', (e) => { let v = Math.max(0, Math.min(100, parseFloat(e.target.value) || 0)); guestsImgYPosition = v / 100; guestsImgYPosSlider.value = v; renderCertificate(); });

// Guests image size listener
guestsImgSizeSlider.addEventListener('input', (e) => { guestsImgSizeRatio = e.target.value / 100; guestsImgSizeInput.value = e.target.value; renderCertificate(); });
guestsImgSizeInput.addEventListener('input', (e) => { let v = Math.max(5, Math.min(50, parseFloat(e.target.value) || 5)); guestsImgSizeRatio = v / 100; guestsImgSizeSlider.value = v; renderCertificate(); });

// Guests image width listener
guestsImgWidthSlider.addEventListener('input', (e) => { guestsImgWidthRatio = e.target.value / 100; guestsImgWidthInput.value = e.target.value; renderCertificate(); });
guestsImgWidthInput.addEventListener('input', (e) => { let v = Math.max(5, Math.min(50, parseFloat(e.target.value) || 5)); guestsImgWidthRatio = v / 100; guestsImgWidthSlider.value = v; renderCertificate(); });

// Individual reset buttons
resetImageBtn.addEventListener('click', () => {
    // Reset to default
    imageXPosition = 0.2535; imageYPosition = 0.8409; imageSizeRatio = 0.586;
    imageWidthRatio = 0.264; imageHeightRatio = 0.197;
    imageCornerTR = 0; imageCornerBL = 0;
    imageXPosSlider.value = 25.35; imageXInput.value = 25.35;
    imageYPosSlider.value = 84.09; imageYInput.value = 84.09;
    imageSizeSlider.value = 58.6; imageSizeInput.value = 58.6;
    imageWidthSlider.value = 26.4; imageWidthInput.value = 26.4;
    imageHeightSlider.value = 19.7; imageHeightInput.value = 19.7;
    imageCornerTRSlider.value = 0; imageCornerTRInput.value = 0;
    imageCornerBLSlider.value = 0; imageCornerBLInput.value = 0;
    renderCertificate();
});

resetNameBtn.addEventListener('click', () => {
    // Reset to default
    nameXPosition = 0.5; nameYPosition = 0.166; nameFontSizeRatio = 0.024;
    nameXPosSlider.value = 50; nameXInput.value = 50;
    nameYPosSlider.value = 16.6; nameYInput.value = 16.6;
    nameSizeSlider.value = 2.4; nameSizeInput.value = 2.4;
    renderCertificate();
});

if (resetThemeBtn) {
    resetThemeBtn.addEventListener('click', () => {
        themeXPosition = 0.7414; themeYPosition = 0.3092; themeFontSizeRatio = 0.021;
        themeXPosSlider.value = 74.14; themeXInput.value = 74.14;
        themeYPosSlider.value = 30.92; themeYInput.value = 30.92;
        if (themeSizeSlider && themeSizeInput) {
            themeSizeSlider.value = 2.1; themeSizeInput.value = 2.1;
        }
        renderCertificate();
    });
}

resetThemeImgBtn.addEventListener('click', () => {
    themeXPosition = 0.7414; themeYPosition = 0.3092; themeImgSizeRatio = 0.284; themeImgWidthRatio = 0.396;
    themeXPosSlider.value = 74.14; themeXInput.value = 74.14;
    themeYPosSlider.value = 30.92; themeYInput.value = 30.92;
    themeImgSizeSlider.value = 28.4; themeImgSizeInput.value = 28.4;
    themeImgWidthSlider.value = 39.6; themeImgWidthInput.value = 39.6;
    renderCertificate();
});

resetThemeTextBtn.addEventListener('click', () => {
    themeTextXPosition = 0.8199; themeTextYPosition = 0.2308; themeTextFontSizeRatio = 0.0182;
    themeTextXPosSlider.value = 81.99; themeTextXInput.value = 81.99;
    themeTextYPosSlider.value = 23.08; themeTextYInput.value = 23.08;
    themeTextSizeSlider.value = 1.82; themeTextSizeInput.value = 1.82;
    renderCertificate();
});

resetVenueBtn.addEventListener('click', () => {
    venueTextXPosition = 0.8405; venueTextYPosition = 0.3915; venueTextFontSizeRatio = 0.017;
    venueXPosSlider.value = 84.05; venueXInput.value = 84.05;
    venueYPosSlider.value = 39.15; venueYInput.value = 39.15;
    venueSizeSlider.value = 1.7; venueSizeInput.value = 1.7;
    renderCertificate();
});

resetGuestsBtn.addEventListener('click', () => {
    guestsTextXPosition = 0.7805; guestsTextYPosition = 0.5268; guestsTextFontSizeRatio = 0.02;
    guestsXPosSlider.value = 78.05; guestsXInput.value = 78.05;
    guestsYPosSlider.value = 52.68; guestsYInput.value = 52.68;
    guestsSizeSlider.value = 2; guestsSizeInput.value = 2;
    renderCertificate();
});

resetCateringBtn.addEventListener('click', () => {
    cateringTextXPosition = 0.8207; cateringTextYPosition = 0.6881; cateringTextFontSizeRatio = 0.02;
    cateringXPosSlider.value = 82.07; cateringXInput.value = 82.07;
    cateringYPosSlider.value = 68.81; cateringYInput.value = 68.81;
    cateringSizeSlider.value = 2; cateringSizeInput.value = 2;
    renderCertificate();
});

resetCateringImgBtn.addEventListener('click', () => {
    cateringXPosition = 0.7414; cateringYPosition = 0.7544; cateringImgSizeRatio = 0.234; cateringImgWidthRatio = 0.396;
    cateringXPosSlider.value = 74.14; cateringXInput.value = 74.14;
    cateringYPosSlider.value = 75.44; cateringYInput.value = 75.44;
    cateringImgSizeSlider.value = 23.4; cateringImgSizeInput.value = 23.4;
    cateringImgWidthSlider.value = 39.6; cateringImgWidthInput.value = 39.6;
    renderCertificate();
});

resetColorBtn.addEventListener('click', () => {
    colorTextXPosition = 0.7854; colorTextYPosition = 0.8223; colorTextFontSizeRatio = 0.018;
    colorXPosSlider.value = 78.54; colorXInput.value = 78.54;
    colorYPosSlider.value = 82.23; colorYInput.value = 82.23;
    colorSizeSlider.value = 1.8; colorSizeInput.value = 1.8;
    renderCertificate();
});

resetColorImgBtn.addEventListener('click', () => {
    colorXPosition = 0.7414; colorYPosition = 0.892; colorImgSizeRatio = 0.243; colorImgWidthRatio = 0.396;
    colorXPosSlider.value = 74.14; colorXInput.value = 74.14;
    colorYPosSlider.value = 89.2; colorYInput.value = 89.2;
    colorImgSizeSlider.value = 24.3; colorImgSizeInput.value = 24.3;
    colorImgWidthSlider.value = 39.6; colorImgWidthInput.value = 39.6;
    renderCertificate();
});

resetVenueImgBtn.addEventListener('click', () => {
    venueImgXPosition = 0.7414; venueImgYPosition = 0.4569; venueImgSizeRatio = 0.246; venueImgWidthRatio = 0.396;
    venueImgXPosSlider.value = 74.14; venueImgXInput.value = 74.14;
    venueImgYPosSlider.value = 45.69; venueImgYInput.value = 45.69;
    venueImgSizeSlider.value = 24.6; venueImgSizeInput.value = 24.6;
    venueImgWidthSlider.value = 39.6; venueImgWidthInput.value = 39.6;
    renderCertificate();
});

resetGuestsImgBtn.addEventListener('click', () => {
    guestsImgXPosition = 0.7414; guestsImgYPosition = 0.6026; guestsImgSizeRatio = 0.20; guestsImgWidthRatio = 0.396;
    guestsImgXPosSlider.value = 74.14; guestsImgXInput.value = 74.14;
    guestsImgYPosSlider.value = 60.26; guestsImgYInput.value = 60.26;
    guestsImgSizeSlider.value = 20; guestsImgSizeInput.value = 20;
    guestsImgWidthSlider.value = 39.6; guestsImgWidthInput.value = 39.6;
    renderCertificate();
});

// Reset position button - Reset all fields
resetPositionBtn.addEventListener('click', () => {
    // Image
    imageXPosition = 0.2535; imageYPosition = 0.8409; imageSizeRatio = 0.586;
    imageWidthRatio = 0.264; imageHeightRatio = 0.197;
    imageCornerTR = 0; imageCornerBL = 0;
    imageXPosSlider.value = 25.35; imageXInput.value = 25.35;
    imageYPosSlider.value = 84.09; imageYInput.value = 84.09;
    imageSizeSlider.value = 58.6; imageSizeInput.value = 58.6;
    imageWidthSlider.value = 26.4; imageWidthInput.value = 26.4;
    imageHeightSlider.value = 19.7; imageHeightInput.value = 19.7;
    imageCornerTRSlider.value = 0; imageCornerTRInput.value = 0;
    imageCornerBLSlider.value = 0; imageCornerBLInput.value = 0;
    
    // Name
    nameXPosition = 0.5; nameYPosition = 0.166; nameFontSizeRatio = 0.024;
    nameXPosSlider.value = 50; nameXInput.value = 50;
    nameYPosSlider.value = 16.6; nameYInput.value = 16.6;
    nameSizeSlider.value = 2.4; nameSizeInput.value = 2.4;
    
    // Theme image
    themeXPosition = 0.7414; themeYPosition = 0.3092; themeFontSizeRatio = 0.021; themeImgSizeRatio = 0.284; themeImgWidthRatio = 0.396;
    themeXPosSlider.value = 74.14; themeXInput.value = 74.14;
    themeYPosSlider.value = 30.92; themeYInput.value = 30.92;
    if (themeSizeSlider && themeSizeInput) {
        themeSizeSlider.value = 2.1; themeSizeInput.value = 2.1;
    }
    themeImgSizeSlider.value = 28.4; themeImgSizeInput.value = 28.4;
    themeImgWidthSlider.value = 39.6; themeImgWidthInput.value = 39.6;
    
    // Theme text
    themeTextXPosition = 0.8199; themeTextYPosition = 0.2308; themeTextFontSizeRatio = 0.0182;
    themeTextXPosSlider.value = 81.99; themeTextXInput.value = 81.99;
    themeTextYPosSlider.value = 23.08; themeTextYInput.value = 23.08;
    themeTextSizeSlider.value = 1.82; themeTextSizeInput.value = 1.82;
    
    // Venue text
    venueXPosition = 0.81; venueYPosition = 0.4844; venueFontSizeRatio = 0.021;
    venueXPosSlider.value = 81; venueXInput.value = 81;
    venueYPosSlider.value = 48.44; venueYInput.value = 48.44;
    venueSizeSlider.value = 2.1; venueSizeInput.value = 2.1;
    
    // Venue image
    venueImgXPosition = 0.7414; venueImgYPosition = 0.4569; venueImgSizeRatio = 0.246; venueImgWidthRatio = 0.396;
    venueImgXPosSlider.value = 74.14; venueImgXInput.value = 74.14;
    venueImgYPosSlider.value = 45.69; venueImgYInput.value = 45.69;
    venueImgSizeSlider.value = 24.6; venueImgSizeInput.value = 24.6;
    venueImgWidthSlider.value = 39.6; venueImgWidthInput.value = 39.6;
    
    // Guests text
    guestsXPosition = 0.7698; guestsYPosition = 0.5798; guestsFontSizeRatio = 0.021;
    guestsXPosSlider.value = 76.98; guestsXInput.value = 76.98;
    guestsYPosSlider.value = 57.98; guestsYInput.value = 57.98;
    guestsSizeSlider.value = 2.1; guestsSizeInput.value = 2.1;
    
    // Guests image
    guestsImgXPosition = 0.7414; guestsImgYPosition = 0.6026; guestsImgSizeRatio = 0.20; guestsImgWidthRatio = 0.396;
    guestsImgXPosSlider.value = 74.14; guestsImgXInput.value = 74.14;
    guestsImgYPosSlider.value = 60.26; guestsImgYInput.value = 60.26;
    guestsImgSizeSlider.value = 20; guestsImgSizeInput.value = 20;
    guestsImgWidthSlider.value = 39.6; guestsImgWidthInput.value = 39.6;
    
    // Catering
    cateringXPosition = 0.7414; cateringYPosition = 0.7544; cateringFontSizeRatio = 0.021; cateringImgSizeRatio = 0.234; cateringImgWidthRatio = 0.396;
    cateringXPosSlider.value = 74.14; cateringXInput.value = 74.14;
    cateringYPosSlider.value = 75.44; cateringYInput.value = 75.44;
    cateringSizeSlider.value = 2.1; cateringSizeInput.value = 2.1;
    cateringImgSizeSlider.value = 23.4; cateringImgSizeInput.value = 23.4;
    cateringImgWidthSlider.value = 39.6; cateringImgWidthInput.value = 39.6;
    
    // Color
    colorXPosition = 0.7414; colorYPosition = 0.892; colorFontSizeRatio = 0.021; colorImgSizeRatio = 0.266; colorImgWidthRatio = 0.396;
    colorXPosSlider.value = 74.14; colorXInput.value = 74.14;
    colorYPosSlider.value = 89.2; colorYInput.value = 89.2;
    colorSizeSlider.value = 2.1; colorSizeInput.value = 2.1;
    colorImgSizeSlider.value = 26.6; colorImgSizeInput.value = 26.6;
    colorImgWidthSlider.value = 39.6; colorImgWidthInput.value = 39.6;
    
    renderCertificate();
});

// Reset button functionality
resetBtn.addEventListener('click', () => {
    brideNameInput.value = '';
    groomNameInput.value = '';
    themeInput.value = '';
    venueInput.value = '';
    guestsInput.value = '';
    cateringInput.value = '';
    colorPaletteInput.value = '';
    
    // Clear all images
    themeImage = null;
    venueImage = null;
    guestsImage = null;
    cateringImage = null;
    colorImage = null;
    uploadedImage = null;
    
    // Clear image preview
    imagePreview.style.display = 'none';
    previewImg.src = '';
    
    renderCertificate();
});

// Download button functionality - Export as JPEG
downloadBtn.addEventListener('click', () => {
    // Generate filename with bride and groom names
    const brideName = brideNameInput.value || 'Bride';
    const groomName = groomNameInput.value || 'Groom';
    const filename = `${brideName} & ${groomName} BEFORE I DO CHECKLIST.jpg`;
    
    // Convert canvas to JPEG (quality: 0.95 = 95%)
    const imgData = canvas.toDataURL('image/jpeg', 0.95);
    
    // Create a temporary link element
    const link = document.createElement('a');
    link.download = filename;
    link.href = imgData;
    link.click();
});

// Zoom functionality
function updateZoom() {
    canvasWrapper.style.transform = `scale(${zoomLevel}) translate(${translateX}px, ${translateY}px)`;
    zoomLevelDisplay.textContent = `${Math.round(zoomLevel * 100)}%`;
}

zoomInBtn.addEventListener('click', () => {
    if (zoomLevel < maxZoom) {
        zoomLevel = Math.min(zoomLevel + zoomStep, maxZoom);
        updateZoom();
    }
});

zoomOutBtn.addEventListener('click', () => {
    if (zoomLevel > minZoom) {
        zoomLevel = Math.max(zoomLevel - zoomStep, minZoom);
        updateZoom();
    }
});

resetZoomBtn.addEventListener('click', () => {
    zoomLevel = 0.4; // Reset to 40%
    translateX = 0;
    translateY = 0;
    updateZoom();
});

// Mouse wheel zoom
canvasContainer.addEventListener('wheel', (e) => {
    e.preventDefault();
    
    if (e.deltaY < 0) {
        // Zoom in
        if (zoomLevel < maxZoom) {
            zoomLevel = Math.min(zoomLevel + zoomStep, maxZoom);
        }
    } else {
        // Zoom out
        if (zoomLevel > minZoom) {
            zoomLevel = Math.max(zoomLevel - zoomStep, minZoom);
        }
    }
    
    updateZoom();
});

// Pan functionality
canvasContainer.addEventListener('mousedown', (e) => {
    isPanning = true;
    startX = e.clientX - translateX;
    startY = e.clientY - translateY;
    canvasContainer.style.cursor = 'grabbing';
    canvasWrapper.classList.add('dragging');
});

canvasContainer.addEventListener('mousemove', (e) => {
    if (isPanning) {
        e.preventDefault();
        translateX = e.clientX - startX;
        translateY = e.clientY - startY;
        updateZoom();
    }
});

canvasContainer.addEventListener('mouseup', () => {
    isPanning = false;
    canvasContainer.style.cursor = 'grab';
    canvasWrapper.classList.remove('dragging');
});

canvasContainer.addEventListener('mouseleave', () => {
    if (isPanning) {
        isPanning = false;
        canvasContainer.style.cursor = 'grab';
        canvasWrapper.classList.remove('dragging');
    }
});

// Load template image and initialize (must be at the end after all functions are defined)
function loadTemplate(templateName) {
    const templateMap = {
        'template1': 'template/template1.png',
        'template2': 'template/template2.png',
        'template3': 'template/template3.png'
    };
    
    // Apply template-specific settings
    if (templateSettings[templateName]) {
        const settings = templateSettings[templateName];
        imageXPosition = settings.imageXPosition;
        imageYPosition = settings.imageYPosition;
        imageSizeRatio = settings.imageSizeRatio;
        imageWidthRatio = settings.imageWidthRatio;
        imageHeightRatio = settings.imageHeightRatio;
        imageCornerTR = settings.imageCornerTR;
        imageCornerBL = settings.imageCornerBL;
        
        // Update UI controls
        imageXPosSlider.value = settings.imageXPosition * 100;
        imageXInput.value = settings.imageXPosition * 100;
        imageYPosSlider.value = settings.imageYPosition * 100;
        imageYInput.value = settings.imageYPosition * 100;
        imageSizeSlider.value = settings.imageSizeRatio * 100;
        imageSizeInput.value = settings.imageSizeRatio * 100;
        imageWidthSlider.value = settings.imageWidthRatio * 100;
        imageWidthInput.value = settings.imageWidthRatio * 100;
        imageHeightSlider.value = settings.imageHeightRatio * 100;
        imageHeightInput.value = settings.imageHeightRatio * 100;
        imageCornerTRSlider.value = settings.imageCornerTR;
        imageCornerTRInput.value = settings.imageCornerTR;
        imageCornerBLSlider.value = settings.imageCornerBL;
        imageCornerBLInput.value = settings.imageCornerBL;
    }
    
    templateImg.src = templateMap[templateName] || 'template/template1.png';
    console.log('Loading template:', templateImg.src);
}

templateImg.onload = () => {
    console.log('Template loaded successfully:', templateImg.width, 'x', templateImg.height);
    // Set canvas dimensions to match template
    canvas.width = templateImg.width;
    canvas.height = templateImg.height;
    
    // Update cached dimensions
    canvasWidth = canvas.width;
    canvasHeight = canvas.height;
    
    // Initial render
    renderCertificate();
    
    // Set initial zoom display
    updateZoom();
};

templateImg.onerror = () => {
    console.error('Failed to load template');
    alert('Failed to load template image. Please check if the template file exists in the template folder');
};

// Template selection handler
templateSelect.addEventListener('change', () => {
    loadTemplate(templateSelect.value);
});

// Load the default template
loadTemplate('template1');
console.log('Starting to load template...');

// Memory optimization: Clean up when window closes
window.addEventListener('beforeunload', () => {
    // Stop video stream if active
    if (videoStream) {
        videoStream.getTracks().forEach(track => track.stop());
    }
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Clear image references
    uploadedImage = null;
    themeImage = null;
    venueImage = null;
    cateringImage = null;
    colorImage = null;
});

// Performance monitoring (remove in production)
if (window.performance && window.performance.memory) {
    setInterval(() => {
        const memory = window.performance.memory;
        console.log('Memory:', {
            used: (memory.usedJSHeapSize / 1048576).toFixed(2) + ' MB',
            total: (memory.totalJSHeapSize / 1048576).toFixed(2) + ' MB'
        });
    }, 30000); // Log every 30 seconds
}

