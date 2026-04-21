import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';
import { useAuthStore } from '../store/useAuthStore';
import { RootStackParamList, AuthStackParamList, MainTabParamList } from './types';
import { theme } from '@theme';

// Auth Screens
import { SplashScreen } from '../features/auth/screens/SplashScreen';
import { OnboardingScreen } from '../features/auth/screens/OnboardingScreen';
import { LoginScreen } from '../features/auth/screens/LoginScreen';
import { SignupScreen } from '../features/auth/screens/SignupScreen';
import { ForgotPasswordScreen } from '../features/auth/screens/ForgotPasswordScreen';

// Tab Screens
import { HomeScreen } from '../features/home/screens/HomeScreen';
import { DocumentsScreen } from '../features/documents/screens/DocumentsScreen';
import { ChatListScreen } from '../features/chat/screens/ChatListScreen';
import { BillsScreen } from '../features/bills/screens/BillsScreen';
import { ProfileScreen } from '../features/profile/screens/ProfileScreen';

// Nested Screens
import { DocumentDetailScreen } from '../features/documents/screens/DocumentDetailScreen';
import { BillDetailScreen } from '../features/bills/screens/BillDetailScreen';
import { ChatDetailScreen } from '../features/chat/screens/ChatDetailScreen';
import { SearchScreen } from '../features/home/screens/SearchScreen';
import { NotificationsScreen } from '../features/notifications/screens/NotificationsScreen';
import { SettingsScreen } from '../features/profile/screens/SettingsScreen';
import { UploadScreen } from '../features/documents/screens/UploadScreen';
import { ScanBillScreen } from '../features/documents/screens/ScanBillScreen';

const RootStack = createNativeStackNavigator<RootStackParamList>();
const AuthStack = createNativeStackNavigator<AuthStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

const AuthNavigator = () => (
  <AuthStack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: theme.colors.background } }}>
    <AuthStack.Screen name="Splash" component={SplashScreen} />
    <AuthStack.Screen name="Onboarding" component={OnboardingScreen} />
    <AuthStack.Screen name="Login" component={LoginScreen} />
    <AuthStack.Screen name="Signup" component={SignupScreen} />
    <AuthStack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
  </AuthStack.Navigator>
);

const TabNavigator = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      headerShown: false,
      tabBarActiveTintColor: theme.colors.primary,
      tabBarInactiveTintColor: theme.colors.inactive,
      tabBarStyle: {
        backgroundColor: theme.colors.surface,
        borderTopColor: theme.colors.border,
        elevation: 8,
        height: 60,
        paddingBottom: 8,
      },
      tabBarIcon: ({ color, size }) => {
        let iconName = '';
        if (route.name === 'HomeTab') iconName = 'home-outline';
        else if (route.name === 'DocumentsTab') iconName = 'folder-outline';
        else if (route.name === 'ChatTab') iconName = 'chatbubble-ellipses-outline';
        else if (route.name === 'BillsTab') iconName = 'receipt-outline';
        else if (route.name === 'ProfileTab') iconName = 'person-outline';
        return <Icon name={iconName} size={size} color={color} />;
      },
    })}
  >
    <Tab.Screen name="HomeTab" component={HomeScreen} options={{ tabBarLabel: 'Home' }} />
    <Tab.Screen name="DocumentsTab" component={DocumentsScreen} options={{ tabBarLabel: 'Documents' }} />
    <Tab.Screen name="ChatTab" component={ChatListScreen} options={{ tabBarLabel: 'Chat' }} />
    <Tab.Screen name="BillsTab" component={BillsScreen} options={{ tabBarLabel: 'Bills' }} />
    <Tab.Screen name="ProfileTab" component={ProfileScreen} options={{ tabBarLabel: 'Profile' }} />
  </Tab.Navigator>
);

export const RootNavigator = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return (
    <NavigationContainer>
      <RootStack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: theme.colors.background } }}>
        {!isAuthenticated ? (
          <RootStack.Screen name="Auth" component={AuthNavigator} />
        ) : (
          <>
            <RootStack.Screen name="Main" component={TabNavigator} />
            <RootStack.Screen name="DocumentDetail" component={DocumentDetailScreen} />
            <RootStack.Screen name="BillDetail" component={BillDetailScreen} />
            <RootStack.Screen name="ChatDetail" component={ChatDetailScreen} />
            <RootStack.Screen name="Search" component={SearchScreen} />
            <RootStack.Screen name="Notifications" component={NotificationsScreen} />
            <RootStack.Screen name="Settings" component={SettingsScreen} />
            <RootStack.Screen name="Upload" component={UploadScreen} options={{ presentation: 'modal' }} />
            <RootStack.Screen name="ScanBill" component={ScanBillScreen} options={{ presentation: 'modal' }} />
          </>
        )}
      </RootStack.Navigator>
    </NavigationContainer>
  );
};
