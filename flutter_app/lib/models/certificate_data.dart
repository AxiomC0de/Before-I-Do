import 'dart:typed_data';
import 'package:flutter/material.dart';

/// Model class to hold all certificate data
/// This matches the data structure from your JavaScript version
class CertificateData {
  // Template selection (1, 2, or 3)
  String selectedTemplate = 'template1';
  
  // Uploaded image
  Uint8List? uploadedImage;
  
  // Image position and size
  double imageXPosition = 0.5;  // Center X
  double imageYPosition = 0.35; // Default Y position
  double imageSizeRatio = 0.476;
  double imageWidthRatio = 0.35;
  double imageHeightRatio = 0.49;
  double imageCornerTL = 0;     // Top-left corner radius
  double imageCornerTR = 50;    // Top-right corner radius
  double imageCornerBL = 50;    // Bottom-left corner radius
  double imageCornerBR = 0;     // Bottom-right corner radius
  
  // Text content
  String venueText = '';
  String guestsText = '';
  String cateringText = '';
  String colorPaletteText = '';
  
  // Text positions
  double venueX = 0.5;
  double venueY = 0.67;
  double guestsX = 0.5;
  double guestsY = 0.755;
  double cateringX = 0.5;
  double cateringY = 0.835;
  double colorPaletteX = 0.5;
  double colorPaletteY = 0.915;
  
  // Text sizes
  double venueFontSize = 18;
  double guestsFontSize = 18;
  double cateringFontSize = 18;
  double colorPaletteFontSize = 18;
  
  // Color palette (matching your JavaScript color mapping)
  final Map<String, Color> colorPalette = {
    'White': const Color(0xFF2C2C2C),
    'Gold': const Color(0xFFB8860B),
    'Light Green': const Color(0xFF2E7D32),
    'Dark Green': const Color(0xFF1B5E20),
    'Light Pink': const Color(0xFFEC407A),
    'Dark Pink': const Color(0xFFC2185B),
    'Cream': const Color(0xFF3E2723),
    'Maroon': const Color(0xFF6A1B1B),
  };
  
  String venueColor = 'Dark Green';
  String guestsColor = 'Dark Green';
  String cateringColor = 'Dark Green';
  String colorPaletteColor = 'Dark Green';
  
  // Theme colors (matching your JavaScript theme system)
  final Map<String, Color> themeColors = {
    'Classic': const Color(0xFF1a1a1a),
    'Rustic': const Color(0xFF8B4513),
    'Modern': const Color(0xFF2C3E50),
    'Romantic': const Color(0xFFFF1493),
    'Garden': const Color(0xFF228B22),
    'Beach': const Color(0xFF4682B4),
  };
  
  String selectedTheme = 'Classic';
  
  // Helper method to get color from palette
  Color getColorFromPalette(String colorName) {
    return colorPalette[colorName] ?? const Color(0xFF1B5E20);
  }
  
  // Helper method to get theme color
  Color getThemeColor() {
    return themeColors[selectedTheme] ?? const Color(0xFF1a1a1a);
  }
  
  // Template-specific image position defaults (matching JavaScript)
  void applyTemplateDefaults(String template) {
    switch (template) {
      case 'template1':
        imageXPosition = 0.5;
        imageYPosition = 0.35;
        break;
      case 'template2':
        imageXPosition = 0.5;
        imageYPosition = 0.33;
        break;
      case 'template3':
        imageXPosition = 0.5;
        imageYPosition = 0.36;
        break;
    }
  }
}
