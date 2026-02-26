import 'package:flutter/material.dart';

class AssessmentScreen extends StatefulWidget {
  const AssessmentScreen({super.key});

  @override
  State<AssessmentScreen> createState() => _AssessmentScreenState();
}

class _AssessmentScreenState extends State<AssessmentScreen> {
  int _selectedScore = 0;
  final TextEditingController _notesController = TextEditingController();
  bool _isRecording = false;

  final List<String> _indicators = [
    'Merespon Instruksi',
    'Menambah Kosakata',
    'Bercerita'
  ]; // Will be fetched from Convex based on child's age group
  
  String _selectedIndicator = 'Merespon Instruksi';

  void _toggleRecording() {
    setState(() {
      _isRecording = !_isRecording;
      if (!_isRecording) {
        // Mocking Voice to Text (VTT) functionality
        _notesController.text += ' (VTT): Anak menunjukkan progres yang sangat baik dalam memahami instruksi.';
      }
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Input Assessment'),
        actions: [
          IconButton(
            icon: const Icon(Icons.save),
            onPressed: () {
              ScaffoldMessenger.of(context).showSnackBar(
                const SnackBar(content: Text('Assessment Saved!')),
              );
            },
          )
        ],
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text('Student', style: TextStyle(fontWeight: FontWeight.bold)),
            const SizedBox(height: 8),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 12),
              decoration: BoxDecoration(
                border: Border.all(color: Colors.grey.shade300),
                borderRadius: BorderRadius.circular(8),
              ),
              child: const DropdownButtonHideUnderline(
                child: DropdownButton<String>(
                  isExpanded: true,
                  value: 'Andi (4-6 Thn)',
                  items: [
                    DropdownMenuItem(value: 'Andi (4-6 Thn)', child: Text('Andi (4-6 Thn)')),
                  ],
                  onChanged: null,
                ),
              ),
            ),
            const SizedBox(height: 24),
            
            const Text('Indicator', style: TextStyle(fontWeight: FontWeight.bold)),
            const SizedBox(height: 8),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 12),
              decoration: BoxDecoration(
                border: Border.all(color: Colors.grey.shade300),
                borderRadius: BorderRadius.circular(8),
              ),
              child: DropdownButtonHideUnderline(
                child: DropdownButton<String>(
                  isExpanded: true,
                  value: _selectedIndicator,
                  items: _indicators.map((String ind) {
                    return DropdownMenuItem<String>(
                      value: ind,
                      child: Text(ind),
                    );
                  }).toList(),
                  onChanged: (val) {
                    if (val != null) {
                      setState(() {
                        _selectedIndicator = val;
                      });
                    }
                  },
                ),
              ),
            ),
            const SizedBox(height: 24),
            
            const Text('Score (1-4)', style: TextStyle(fontWeight: FontWeight.bold)),
            const SizedBox(height: 8),
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: List.generate(4, (index) {
                final score = index + 1;
                final isSelected = _selectedScore == score;
                return InkWell(
                  onTap: () => setState(() => _selectedScore = score),
                  child: Container(
                    height: 50,
                    width: 50,
                    alignment: Alignment.center,
                    decoration: BoxDecoration(
                      color: isSelected ? Colors.blue : Colors.grey.shade200,
                      shape: BoxShape.circle,
                    ),
                    child: Text(
                      score.toString(),
                      style: TextStyle(
                        fontSize: 18,
                        fontWeight: FontWeight.bold,
                        color: isSelected ? Colors.white : Colors.black87,
                      ),
                    ),
                  ),
                );
              }),
            ),
            const SizedBox(height: 8),
            const Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Text('Belum', style: TextStyle(fontSize: 12, color: Colors.grey)),
                Text('Sangat Baik', style: TextStyle(fontSize: 12, color: Colors.grey)),
              ],
            ),
            
            const SizedBox(height: 24),
            
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                const Text('Notes', style: TextStyle(fontWeight: FontWeight.bold)),
                IconButton(
                  icon: Icon(
                    _isRecording ? Icons.stop_circle : Icons.mic,
                    color: _isRecording ? Colors.red : Colors.blue,
                  ),
                  onPressed: _toggleRecording,
                ),
              ],
            ),
            if (_isRecording)
               const Padding(
                 padding: EdgeInsets.only(bottom: 8.0),
                 child: Text('Listening...', style: TextStyle(color: Colors.red, fontStyle: FontStyle.italic)),
               ),
            TextFormField(
              controller: _notesController,
              maxLines: 5,
              decoration: const InputDecoration(
                hintText: 'Type or tap mic to record via VTT...',
                border: OutlineInputBorder(),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
