import 'package:flutter/material.dart';
import 'dart:ui' as ui;
import '../models/certificate_data.dart';

class CertificateCanvas extends StatelessWidget {
  final CertificateData certificateData;

  const CertificateCanvas({
    super.key,
    required this.certificateData,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      constraints: const BoxConstraints(
        maxWidth: 800,
        maxHeight: 1200,
      ),
      child: Card(
        elevation: 8,
        child: CustomPaint(
          painter: CertificatePainter(certificateData),
          child: const AspectRatio(
            aspectRatio: 1294 / 2000, // Template aspect ratio
          ),
        ),
      ),
    );
  }
}

class CertificatePainter extends CustomPainter {
  final CertificateData data;

  CertificatePainter(this.data);

  @override
  void paint(Canvas canvas, Size size) {
    // Background
    final paint = Paint()..color = const Color(0xFFF9F6F1);
    canvas.drawRect(Rect.fromLTWH(0, 0, size.width, size.height), paint);

    // White background
    paint.color = Colors.white;
    canvas.drawRect(Rect.fromLTWH(0, 0, size.width, size.height), paint);

    // TODO: Load and draw template image
    // For now, draw a placeholder
    _drawPlaceholder(canvas, size);

    // TODO: Draw uploaded image if exists
    if (data.uploadedImage != null) {
      _drawUploadedImage(canvas, size);
    }

    // Draw text labels
    _drawText(canvas, size, data.venueText, data.venueX, data.venueY, 
              data.venueFontSize, data.getColorFromPalette(data.venueColor));
    _drawText(canvas, size, data.guestsText, data.guestsX, data.guestsY, 
              data.guestsFontSize, data.getColorFromPalette(data.guestsColor));
    _drawText(canvas, size, data.cateringText, data.cateringX, data.cateringY, 
              data.cateringFontSize, data.getColorFromPalette(data.cateringColor));
    _drawText(canvas, size, data.colorPaletteText, data.colorPaletteX, data.colorPaletteY, 
              data.colorPaletteFontSize, data.getColorFromPalette(data.colorPaletteColor));
  }

  void _drawPlaceholder(Canvas canvas, Size size) {
    // Draw a simple border as placeholder for template
    final borderPaint = Paint()
      ..color = Colors.grey[300]!
      ..style = PaintingStyle.stroke
      ..strokeWidth = 2;
    
    canvas.drawRect(
      Rect.fromLTWH(20, 20, size.width - 40, size.height - 40),
      borderPaint,
    );
    
    // Draw template name
    final textPainter = TextPainter(
      text: TextSpan(
        text: 'Template: ${data.selectedTemplate}',
        style: TextStyle(
          color: Colors.grey[400],
          fontSize: 16,
        ),
      ),
      textDirection: TextDirection.ltr,
    );
    textPainter.layout();
    textPainter.paint(canvas, Offset(size.width / 2 - textPainter.width / 2, 40));
  }

  void _drawUploadedImage(Canvas canvas, Size size) {
    // TODO: Implement image drawing with proper scaling and positioning
    // This will match the JavaScript canvas drawing logic
  }

  void _drawText(Canvas canvas, Size size, String text, double x, double y, 
                double fontSize, Color color) {
    if (text.isEmpty) return;

    final textPainter = TextPainter(
      text: TextSpan(
        text: text,
        style: TextStyle(
          fontFamily: 'Playfair Display',
          fontSize: fontSize,
          color: color,
          fontWeight: FontWeight.w600,
        ),
      ),
      textDirection: TextDirection.ltr,
      textAlign: TextAlign.center,
    );

    textPainter.layout();
    
    // Position text (x and y are 0-1 normalized coordinates)
    final xPos = (size.width * x) - (textPainter.width / 2);
    final yPos = size.height * y;
    
    textPainter.paint(canvas, Offset(xPos, yPos));
  }

  @override
  bool shouldRepaint(CertificatePainter oldDelegate) {
    // Repaint when data changes
    return true;
  }
}
