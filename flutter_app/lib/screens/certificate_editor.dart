import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import '../widgets/certificate_canvas.dart';
import '../widgets/control_panel.dart';
import '../models/certificate_data.dart';

class CertificateEditor extends StatefulWidget {
  const CertificateEditor({super.key});

  @override
  State<CertificateEditor> createState() => _CertificateEditorState();
}

class _CertificateEditorState extends State<CertificateEditor> {
  final CertificateData _certificateData = CertificateData();
  
  void _updateCertificate() {
    setState(() {
      // Trigger rebuild to update certificate canvas
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Row(
          children: [
            Image.asset(
              'assets/icons/before_i_do.png',
              height: 32,
              errorBuilder: (context, error, stackTrace) {
                return const Icon(Icons.favorite, size: 32);
              },
            ),
            const SizedBox(width: 12),
            Text(
              'Before I Do Planner',
              style: GoogleFonts.playfairDisplay(
                fontSize: 24,
                fontWeight: FontWeight.bold,
              ),
            ),
          ],
        ),
        actions: [
          // Save/Export buttons will go here
          IconButton(
            icon: const Icon(Icons.picture_as_pdf),
            onPressed: () {
              // TODO: Export to PDF
              ScaffoldMessenger.of(context).showSnackBar(
                const SnackBar(content: Text('PDF export coming soon!')),
              );
            },
            tooltip: 'Export to PDF',
          ),
          IconButton(
            icon: const Icon(Icons.save),
            onPressed: () {
              // TODO: Save image
              ScaffoldMessenger.of(context).showSnackBar(
                const SnackBar(content: Text('Save feature coming soon!')),
              );
            },
            tooltip: 'Save Image',
          ),
          const SizedBox(width: 8),
        ],
      ),
      body: Row(
        children: [
          // Left side - Control Panel (matching your current design)
          Expanded(
            flex: 1,
            child: Container(
              decoration: BoxDecoration(
                color: Colors.grey[100],
                border: Border(
                  right: BorderSide(
                    color: Colors.grey[300]!,
                    width: 1,
                  ),
                ),
              ),
              child: ControlPanel(
                certificateData: _certificateData,
                onUpdate: _updateCertificate,
              ),
            ),
          ),
          
          // Right side - Certificate Canvas (preview)
          Expanded(
            flex: 2,
            child: Container(
              color: Colors.grey[200],
              child: Center(
                child: CertificateCanvas(
                  certificateData: _certificateData,
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}
