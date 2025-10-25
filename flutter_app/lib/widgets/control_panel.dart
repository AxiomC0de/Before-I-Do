import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import '../models/certificate_data.dart';

class ControlPanel extends StatefulWidget {
  final CertificateData certificateData;
  final VoidCallback onUpdate;

  const ControlPanel({
    super.key,
    required this.certificateData,
    required this.onUpdate,
  });

  @override
  State<ControlPanel> createState() => _ControlPanelState();
}

class _ControlPanelState extends State<ControlPanel> {
  final TextEditingController _venueController = TextEditingController();
  final TextEditingController _guestsController = TextEditingController();
  final TextEditingController _cateringController = TextEditingController();
  final TextEditingController _colorPaletteController = TextEditingController();

  @override
  void initState() {
    super.initState();
    _venueController.text = widget.certificateData.venueText;
    _guestsController.text = widget.certificateData.guestsText;
    _cateringController.text = widget.certificateData.cateringText;
    _colorPaletteController.text = widget.certificateData.colorPaletteText;
  }

  @override
  void dispose() {
    _venueController.dispose();
    _guestsController.dispose();
    _cateringController.dispose();
    _colorPaletteController.dispose();
    super.dispose();
  }

  void _notifyUpdate() {
    widget.onUpdate();
  }

  @override
  Widget build(BuildContext context) {
    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        // Template Selection
        _buildSection(
          'Template Selection',
          Icons.image,
          const Color(0xFF006847), // Green
          _buildTemplateSelector(),
        ),
        
        const SizedBox(height: 16),
        
        // Photo Upload
        _buildSection(
          'Photo Upload',
          Icons.camera_alt,
          const Color(0xFF006847),
          _buildPhotoUpload(),
        ),
        
        const SizedBox(height: 16),
        
        // Image Position Controls
        _buildSection(
          'Image Position',
          Icons.open_with,
          const Color(0xFF006847),
          _buildImagePositionControls(),
        ),
        
        const SizedBox(height: 16),
        
        // Text Content
        _buildSection(
          'Text Content',
          Icons.text_fields,
          const Color(0xFFCE1126), // Red
          _buildTextContent(),
        ),
        
        const SizedBox(height: 16),
        
        // Text Position Controls
        _buildSection(
          'Text Positions',
          Icons.format_align_center,
          const Color(0xFFCE1126),
          _buildTextPositionControls(),
        ),
      ],
    );
  }

  Widget _buildSection(String title, IconData icon, Color color, Widget content) {
    return Card(
      elevation: 2,
      child: ExpansionTile(
        initiallyExpanded: true,
        leading: Icon(icon, color: color),
        title: Text(
          title,
          style: GoogleFonts.playfairDisplay(
            fontSize: 18,
            fontWeight: FontWeight.bold,
            color: color,
          ),
        ),
        children: [
          Padding(
            padding: const EdgeInsets.all(16),
            child: content,
          ),
        ],
      ),
    );
  }

  Widget _buildTemplateSelector() {
    return Column(
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceEvenly,
          children: [
            _buildTemplateOption('template1', 'Template 1'),
            _buildTemplateOption('template2', 'Template 2'),
            _buildTemplateOption('template3', 'Template 3'),
          ],
        ),
      ],
    );
  }

  Widget _buildTemplateOption(String templateId, String label) {
    final isSelected = widget.certificateData.selectedTemplate == templateId;
    
    return InkWell(
      onTap: () {
        setState(() {
          widget.certificateData.selectedTemplate = templateId;
          widget.certificateData.applyTemplateDefaults(templateId);
        });
        _notifyUpdate();
      },
      child: Container(
        width: 80,
        height: 100,
        decoration: BoxDecoration(
          border: Border.all(
            color: isSelected ? const Color(0xFF006847) : Colors.grey[300]!,
            width: isSelected ? 3 : 1,
          ),
          borderRadius: BorderRadius.circular(8),
          color: isSelected ? const Color(0xFFE8F5E9) : Colors.white,
        ),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(
              Icons.image,
              size: 40,
              color: isSelected ? const Color(0xFF006847) : Colors.grey,
            ),
            const SizedBox(height: 4),
            Text(
              label,
              style: TextStyle(
                fontSize: 12,
                fontWeight: isSelected ? FontWeight.bold : FontWeight.normal,
                color: isSelected ? const Color(0xFF006847) : Colors.grey,
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildPhotoUpload() {
    return Column(
      children: [
        ElevatedButton.icon(
          onPressed: () {
            // TODO: Implement camera
            ScaffoldMessenger.of(context).showSnackBar(
              const SnackBar(content: Text('Camera feature coming soon!')),
            );
          },
          icon: const Icon(Icons.camera_alt),
          label: const Text('Open Camera'),
          style: ElevatedButton.styleFrom(
            minimumSize: const Size(double.infinity, 48),
          ),
        ),
        const SizedBox(height: 8),
        ElevatedButton.icon(
          onPressed: () {
            // TODO: Implement file picker
            ScaffoldMessenger.of(context).showSnackBar(
              const SnackBar(content: Text('File picker coming soon!')),
            );
          },
          icon: const Icon(Icons.folder),
          label: const Text('Choose from Files'),
          style: ElevatedButton.styleFrom(
            minimumSize: const Size(double.infinity, 48),
          ),
        ),
      ],
    );
  }

  Widget _buildImagePositionControls() {
    return Column(
      children: [
        _buildSlider(
          'X Position',
          widget.certificateData.imageXPosition,
          0.0,
          1.0,
          (value) {
            setState(() => widget.certificateData.imageXPosition = value);
            _notifyUpdate();
          },
        ),
        _buildSlider(
          'Y Position',
          widget.certificateData.imageYPosition,
          0.0,
          1.0,
          (value) {
            setState(() => widget.certificateData.imageYPosition = value);
            _notifyUpdate();
          },
        ),
        _buildSlider(
          'Size',
          widget.certificateData.imageSizeRatio,
          0.1,
          1.0,
          (value) {
            setState(() => widget.certificateData.imageSizeRatio = value);
            _notifyUpdate();
          },
        ),
      ],
    );
  }

  Widget _buildTextContent() {
    return Column(
      children: [
        _buildTextField('Venue', _venueController, (value) {
          widget.certificateData.venueText = value;
          _notifyUpdate();
        }),
        const SizedBox(height: 12),
        _buildTextField('Guests', _guestsController, (value) {
          widget.certificateData.guestsText = value;
          _notifyUpdate();
        }),
        const SizedBox(height: 12),
        _buildTextField('Catering', _cateringController, (value) {
          widget.certificateData.cateringText = value;
          _notifyUpdate();
        }),
        const SizedBox(height: 12),
        _buildTextField('Color Palette', _colorPaletteController, (value) {
          widget.certificateData.colorPaletteText = value;
          _notifyUpdate();
        }),
      ],
    );
  }

  Widget _buildTextPositionControls() {
    return Column(
      children: [
        Text('Venue Position', style: GoogleFonts.playfairDisplay(fontWeight: FontWeight.bold)),
        _buildSlider('X', widget.certificateData.venueX, 0.0, 1.0, (value) {
          setState(() => widget.certificateData.venueX = value);
          _notifyUpdate();
        }),
        _buildSlider('Y', widget.certificateData.venueY, 0.0, 1.0, (value) {
          setState(() => widget.certificateData.venueY = value);
          _notifyUpdate();
        }),
        const Divider(),
        
        Text('Guests Position', style: GoogleFonts.playfairDisplay(fontWeight: FontWeight.bold)),
        _buildSlider('X', widget.certificateData.guestsX, 0.0, 1.0, (value) {
          setState(() => widget.certificateData.guestsX = value);
          _notifyUpdate();
        }),
        _buildSlider('Y', widget.certificateData.guestsY, 0.0, 1.0, (value) {
          setState(() => widget.certificateData.guestsY = value);
          _notifyUpdate();
        }),
      ],
    );
  }

  Widget _buildTextField(String label, TextEditingController controller, Function(String) onChanged) {
    return TextField(
      controller: controller,
      onChanged: onChanged,
      decoration: InputDecoration(
        labelText: label,
        border: const OutlineInputBorder(),
        filled: true,
        fillColor: Colors.white,
      ),
    );
  }

  Widget _buildSlider(String label, double value, double min, double max, Function(double) onChanged) {
    return Row(
      children: [
        SizedBox(
          width: 80,
          child: Text(
            label,
            style: const TextStyle(fontSize: 14),
          ),
        ),
        Expanded(
          child: Slider(
            value: value,
            min: min,
            max: max,
            activeColor: const Color(0xFF006847),
            onChanged: onChanged,
          ),
        ),
        SizedBox(
          width: 50,
          child: Text(
            value.toStringAsFixed(2),
            style: const TextStyle(fontSize: 12),
          ),
        ),
      ],
    );
  }
}
