import 'package:flutter/material.dart';

class ChatScreen extends StatelessWidget {
  const ChatScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        const Padding(
          padding: EdgeInsets.all(16.0),
          child: Align(
            alignment: Alignment.centerLeft,
            child: Text(
              'Chat Center',
              style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold),
            ),
          ),
        ),
        Expanded(
          child: ListView.builder(
            itemCount: 3,
            itemBuilder: (context, index) {
               return ListTile(
                 leading: CircleAvatar(
                   backgroundColor: Colors.blue.shade100,
                   child: const Icon(Icons.person, color: Colors.blue),
                 ),
                 title: Text('Teacher ${['Siti', 'Ayu', 'Budi'][index]}'),
                 subtitle: const Text('Latest message preview...'),
                 trailing: const Text('10:00 AM', style: TextStyle(color: Colors.grey, fontSize: 12)),
                 onTap: () {
                   // Mock open chat
                   ScaffoldMessenger.of(context).showSnackBar(
                      const SnackBar(content: Text('Opening chat...')),
                   );
                 },
               );
            },
          ),
        ),
      ],
    );
  }
}
