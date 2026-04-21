const fs = require('fs');
const path = require('path');

const screens = [
  'auth/SplashScreen',
  'auth/OnboardingScreen',
  'auth/LoginScreen',
  'auth/SignupScreen',
  'auth/ForgotPasswordScreen',
  'home/HomeScreen',
  'home/SearchScreen',
  'documents/DocumentsScreen',
  'documents/DocumentDetailScreen',
  'documents/UploadScreen',
  'documents/ScanBillScreen',
  'chat/ChatListScreen',
  'chat/ChatDetailScreen',
  'bills/BillsScreen',
  'bills/BillDetailScreen',
  'notifications/NotificationsScreen',
  'profile/ProfileScreen',
  'profile/SettingsScreen'
];

const basePath = path.join(__dirname, '../../DocMindAI/src/features');

screens.forEach(screen => {
  const [feature, name] = screen.split('/');
  const dirPath = path.join(basePath, feature, 'screens');
  fs.mkdirSync(dirPath, { recursive: true });
  
  const content = `import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '@theme';

export const ${name} = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>${name}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    ...theme.typography.h2,
    color: theme.colors.text,
  },
});
`;
  
  fs.writeFileSync(path.join(dirPath, `${name}.tsx`), content);
});

console.log('Screens scaffolded.');
