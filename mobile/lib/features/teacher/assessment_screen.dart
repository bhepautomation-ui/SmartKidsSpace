import 'package:flutter/material.dart';

class AssessmentScreen extends StatefulWidget {
  final String studentName;
  
  const AssessmentScreen({super.key, required this.studentName});

  @override
  State<AssessmentScreen> createState() => _AssessmentScreenState();
}

class _AssessmentScreenState extends State<AssessmentScreen> {
  int _score = 3;
  bool _isRecording = false;
  final TextEditingController _notesController = TextEditingController();

  @override
  void dispose() {
    _notesController.dispose();
    super.dispose();
  }

  void _toggleRecording() {
    setState(() {
      _isRecording = !_isRecording;
      if (!_isRecording) {
        // Mock VTT result
        _notesController.text += ' [VTT]: ${widget.studentName} was able to stack 5 blocks independently.';
      }
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text('Assess ${widget.studentName}'),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text('Indicator: Motorik Halus (Stacking Blocks)', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
            const SizedBox(height: 16),
            const Text('Score (1-4)', style: TextStyle(fontWeight: FontWeight.bold)),
            Slider(
              value: _score.toDouble(),
              min: 1,
              max: 4,
              divisions: 3,
              label: _score.toString(),
              onChanged: (double value) {
                setState(() {
                  _score = value.toInt();
                });
              },
            ),
            const SizedBox(height: 24),
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                const Text('Observation Notes', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
                IconButton(
                  icon: Icon(_isRecording ? Icons.mic : Icons.mic_none, color: _isRecording ? Colors.red : Colors.grey),
                  onPressed: _toggleRecording,
                  tooltip: 'Voice to Text',
                ),
              ],
            ),
            if (_isRecording)
              const Padding(
                padding: EdgeInsets.only(bottom: 8.0),
                child: Text('Listening...', style: TextStyle(color: Colors.red, fontStyle: FontStyle.italic)),
              ),
            TextField(
              controller: _notesController,
              maxLines: 5,
              decoration: const InputDecoration(
                border: OutlineInputBorder(),
                hintText: 'Notes will appear here...',
              ),
            ),
            const SizedBox(height: 32),
            SizedBox(
              width: double.infinity,
              child: ElevatedButton(
                onPressed: () {
                  // TODO: Perform Convex Mutation `api.assessments.submitAssessment`
                  ScaffoldMessenger.of(context).showSnackBar(
                    const SnackBar(content: Text('Assessment saved successfully!')),
                  );
                  Navigator.pop(context);
                },
                style: ElevatedButton.styleFrom(
                  padding: const EdgeInsets.symmetric(vertical: 16),
                  backgroundColor: Colors.indigo.shade600,
                  foregroundColor: Colors.white,
                ),
                child: const Text('Save Assessment'),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
