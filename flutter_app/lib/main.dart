import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'screens/certificate_editor.dart';

void main() {
  runApp(const BeforeIDoApp());
}

class BeforeIDoApp extends StatelessWidget {
  const BeforeIDoApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Before I Do Planner',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        // Indian flag colors - Green, White, Red
        primaryColor: const Color(0xFF006847), // Green
        scaffoldBackgroundColor: Colors.white,
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF006847),
          primary: const Color(0xFF006847), // Green
          secondary: const Color(0xFFCE1126), // Red
        ),
        
        // Use Playfair Display font (matching your Electron app)
        textTheme: GoogleFonts.playfairDisplayTextTheme(),
        
        // Button theme
        elevatedButtonTheme: ElevatedButtonThemeData(
          style: ElevatedButton.styleFrom(
            backgroundColor: const Color(0xFF006847), // Green
            foregroundColor: Colors.white,
            textStyle: GoogleFonts.playfairDisplay(
              fontSize: 16,
              fontWeight: FontWeight.w600,
            ),
            padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 12),
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(8),
            ),
          ),
        ),
        
        // AppBar theme
        appBarTheme: AppBarTheme(
          backgroundColor: const Color(0xFF006847), // Green
          foregroundColor: Colors.white,
          elevation: 0,
          titleTextStyle: GoogleFonts.playfairDisplay(
            fontSize: 24,
            fontWeight: FontWeight.bold,
            color: Colors.white,
          ),
        ),
        
        useMaterial3: true,
      ),
      home: const CertificateEditor(),
    );
  }
}
