import 'package:flutter/material.dart';

class CCTVScreen extends StatelessWidget {
  const CCTVScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.all(16.0),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text(
            'Live CCTV',
            style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold),
          ),
          const SizedBox(height: 8),
          const Text('Secure live feed of your child\'s room.'),
          const SizedBox(height: 24),
          AspectRatio(
            aspectRatio: 16 / 9,
            child: Container(
              decoration: BoxDecoration(
                color: Colors.black87,
                borderRadius: BorderRadius.circular(16),
              ),
              child: const Stack(
                alignment: Alignment.center,
                children: [
                   Column(
                     mainAxisAlignment: MainAxisAlignment.center,
                     children: [
                       Icon(Icons.videocam_off, color: Colors.white54, size: 48),
                       SizedBox(height: 16),
                       Text('Connecting to stream...', style: TextStyle(color: Colors.white54)),
                     ],
                   ),
                   Positioned(
                     top: 16,
                     left: 16,
                     child: Container(
                       padding: EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                       decoration: BoxDecoration(
                         color: Colors.red,
                         borderRadius: BorderRadius.all(Radius.circular(4)),
                       ),
                       child: Text('LIVE', style: TextStyle(color: Colors.white, fontSize: 10, fontWeight: FontWeight.bold)),
                     )
                   ),
                   Positioned(
                     bottom: 16,
                     left: 16,
                     child: Text('Explorers 1 Room', style: TextStyle(color: Colors.white, shadows: [Shadow(color: Colors.black, blurRadius: 4)])),
                   )
                ],
              ),
            ),
          ),
          const SizedBox(height: 24),
          const Card(
            child: Padding(
              padding: EdgeInsets.all(16.0),
              child: Row(
                children: [
                  Icon(Icons.info_outline, color: Colors.blue),
                  SizedBox(width: 16),
                  Expanded(
                    child: Text(
                      'Camera streaming is active during operational hours (07:00 - 17:00). You only have access to rooms where your child is currently logged in.',
                      style: TextStyle(color: Colors.black87),
                    ),
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}
