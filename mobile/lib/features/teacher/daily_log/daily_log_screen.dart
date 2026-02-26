import 'package:flutter/material.dart';

class DailyLogScreen extends StatefulWidget {
  const DailyLogScreen({super.key});

  @override
  State<DailyLogScreen> createState() => _DailyLogScreenState();
}

class _DailyLogScreenState extends State<DailyLogScreen> {
  final List<String> _moods = ['Happy', 'Neutral', 'Cranky'];
  String _selectedMood = 'Happy';
  
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Daily Log'),
        actions: [
          IconButton(
            icon: const Icon(Icons.check),
            onPressed: () {
              // TODO: Implement Convex submission logic for daily_logs
              ScaffoldMessenger.of(context).showSnackBar(
                const SnackBar(content: Text('Log Saved Successfully!')),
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
            const Text(
              'Select Student',
              style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 8),
            // Mock Student Selector
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 12),
              decoration: BoxDecoration(
                border: Border.all(color: Colors.grey.shade300),
                borderRadius: BorderRadius.circular(8),
              ),
              child: const DropdownButtonHideUnderline(
                child: DropdownButton<String>(
                  isExpanded: true,
                  value: 'Budi (Explorers)',
                  items: [
                    DropdownMenuItem(value: 'Budi (Explorers)', child: Text('Budi (Explorers)')),
                    DropdownMenuItem(value: 'Ani (Bunnies)', child: Text('Ani (Bunnies)')),
                  ],
                  onChanged: null, // Hook up state
                ),
              ),
            ),
            const SizedBox(height: 24),
            
            // Meals
            const Text(
              'Meals',
              style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 8),
            TextFormField(
              decoration: const InputDecoration(
                labelText: 'Menu',
                border: OutlineInputBorder(),
              ),
            ),
            const SizedBox(height: 12),
            SegmentedButton<String>(
              segments: const [
                ButtonSegment(value: 'habis', label: Text('Habis')),
                ButtonSegment(value: 'sebagian', label: Text('Sebagian')),
                ButtonSegment(value: 'tidak mau', label: Text('Tdk Mau')),
              ],
              selected: const {'habis'},
              onSelectionChanged: (Set<String> newSelection) {
                // Update Meal portion
              },
            ),
            
            const SizedBox(height: 24),
            // Mood
            const Text(
              'Mood',
              style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 8),
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceEvenly,
              children: _moods.map((mood) {
                final isSelected = _selectedMood == mood;
                return GestureDetector(
                  onTap: () {
                    setState(() {
                      _selectedMood = mood;
                    });
                  },
                  child: Chip(
                    label: Text(mood),
                    backgroundColor: isSelected ? Colors.blue.shade100 : Colors.grey.shade100,
                    side: BorderSide(
                      color: isSelected ? Colors.blue : Colors.transparent,
                    ),
                  ),
                );
              }).toList(),
            ),
            
            const SizedBox(height: 24),
            // Nap Time
            const Text(
              'Nap Time',
              style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 8),
            Row(
              children: [
                Expanded(
                  child: OutlinedButton.icon(
                    onIcons: const Icon(Icons.access_time),
                    label: const Text('Start Time'),
                    onPressed: () {},
                  ),
                ),
                const SizedBox(width: 16),
                Expanded(
                  child: OutlinedButton.icon(
                    onIcons: const Icon(Icons.access_time),
                    label: const Text('End Time'),
                    onPressed: () {},
                  ),
                ),
              ],
            ),
            
            const SizedBox(height: 24),
            // Notes
            const Text(
              'General Notes',
              style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 8),
            TextFormField(
              maxLines: 3,
              decoration: const InputDecoration(
                hintText: 'Additional activities or observations...',
                border: OutlineInputBorder(),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
