import 'package:flutter/material.dart';
import 'package:clerk_flutter/clerk_flutter.dart';
import 'package:convex/convex.dart';

import 'features/auth/login_screen.dart';
import 'features/parent/parent_home_screen.dart';
import 'features/teacher/teacher_home_screen.dart';

// Please replace these with actual keys from Clerk Dashboard and Convex Deployment
const String clerkPublishableKey = 'pk_test_placeholder'; 
const String convexUrl = 'https://placeholder.convex.cloud';

void main() {
  // Initialize Convex Client
  final convex = ConvexClient(convexUrl);

  runApp(
    ClerkAuth(
      publishableKey: clerkPublishableKey,
      child: MyApp(convex: convex),
    ),
  );
}

class MyApp extends StatelessWidget {
  final ConvexClient convex;

  const MyApp({super.key, required this.convex});

  @override
  Widget build(BuildContext context) {
    return ConvexProvider(
      client: convex,
      child: MaterialApp(
        title: 'Smart KidSpace',
        theme: ThemeData(
          colorScheme: ColorScheme.fromSeed(seedColor: Colors.blue),
          useMaterial3: true,
        ),
        home: const AuthWrapper(),
      ),
    );
  }
}

class AuthWrapper extends StatelessWidget {
  const AuthWrapper({super.key});

  @override
  Widget build(BuildContext context) {
    return ClerkAuthBuilder(
      signedInBuilder: (context, session) {
        // Here we could route dynamically based on User metadata or role
        // For the sake of this demo framework, we provide a unified selection hub
        // Real implementation would fetch role from Convex using Clerk ID
        return const MainRouterScreen();
      },
      signedOutBuilder: (context) {
        return const LoginScreen();
      },
    );
  }
}

class MainRouterScreen extends StatelessWidget {
  const MainRouterScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Select Profile'),
      ),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            ElevatedButton(
              onPressed: () {
                Navigator.of(context).push(
                  MaterialPageRoute(builder: (_) => const ParentHomeScreen()),
                );
              },
              child: const Text('Enter as Parent'),
            ),
            const SizedBox(height: 20),
            ElevatedButton(
              onPressed: () {
                Navigator.of(context).push(
                  MaterialPageRoute(builder: (_) => const TeacherHomeScreen()),
                );
              },
              child: const Text('Enter as Teacher'),
            ),
          ],
        ),
      ),
    );
  }
}
