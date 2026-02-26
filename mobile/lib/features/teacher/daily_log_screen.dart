import 'package:flutter/material.dart';

class DailyLogScreen extends StatefulWidget {
  final String studentName;
  
  const DailyLogScreen({super.key, required this.studentName});

  @override
  State<DailyLogScreen> createState() => _DailyLogScreenState();
}

class _DailyLogScreenState extends State<DailyLogScreen> {
  String _mealPortion = 'habis';
  String _mood = 'happy';
  final _notesController = TextEditingController();

  @override
  void dispose() {
    _notesController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text('Log for ${widget.studentName}'),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text('Lunch Portion', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
            SegmentedButton<String>(
              segments: const [
                ButtonSegment(value: 'habis', label: Text('Habis')),
                ButtonSegment(value: 'sebagian', label: Text('Sebagian')),
                ButtonSegment(value: 'tidak mau', label: Text('Tidak Mau')),
              ],
              selected: {_mealPortion},
              onSelectionChanged: (Set<String> newSelection) {
                setState(() {
                  _mealPortion = newSelection.first;
                });
              },
            ),
            const SizedBox(height: 24),
            const Text('Child Mood', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
            SegmentedButton<String>(
              segments: const [
                ButtonSegment(value: 'happy', label: Text('Happy 😊')),
                ButtonSegment(value: 'neutral', label: Text('Neutral 😐')),
                ButtonSegment(value: 'cranky', label: Text('Cranky 😢')),
              ],
              selected: {_mood},
              onSelectionChanged: (Set<String> newSelection) {
                setState(() {
                  _mood = newSelection.first;
                });
              },
            ),
            const SizedBox(height: 24),
            const Text('Additional Notes', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
            const SizedBox(height: 8),
            TextField(
              controller: _notesController,
              maxLines: 4,
              decoration: const InputDecoration(
                border: OutlineInputBorder(),
                hintText: 'Enter any specific activities or observations...',
              ),
            ),
            const SizedBox(height: 32),
            SizedBox(
              width: double.infinity,
              child: ElevatedButton(
                onPressed: () {
                  // TODO: Perform Convex Mutation `api.daily_logs.addLog`
                  ScaffoldMessenger.of(context).showSnackBar(
                    const SnackBar(content: Text('Log saved successfully!')),
                  );
                  Navigator.pop(context);
                },
                style: ElevatedButton.styleFrom(
                  padding: const EdgeInsets.symmetric(vertical: 16),
                  backgroundColor: Colors.blue.shade600,
                  foregroundColor: Colors.white,
                ),
                child: const Text('Save Daily Log'),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
