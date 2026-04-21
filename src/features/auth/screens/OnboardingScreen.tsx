import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '@theme';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '@navigation/types';
import { PrimaryButton } from '@components';

type OnboardingNavigationProp = NativeStackNavigationProp<AuthStackParamList, 'Onboarding'>;

export const OnboardingScreen = () => {
  const navigation = useNavigation<OnboardingNavigationProp>();

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Your Documents, Your Intelligence</Text>
        <Text style={styles.subtitle}>
          Upload your PDFs, bills, and images. Our AI reads them and answers your questions using only your secure data.
        </Text>
      </View>
      <View style={styles.footer}>
        <PrimaryButton 
          title="Get Started" 
          onPress={() => navigation.navigate('Signup')} 
          style={styles.button}
        />
        <PrimaryButton 
          title="Log In" 
          variant="outline"
          onPress={() => navigation.navigate('Login')} 
          style={styles.button}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    justifyContent: 'space-between',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.xl,
  },
  title: {
    ...theme.typography.h1,
    color: theme.colors.text,
    textAlign: 'center',
    marginBottom: theme.spacing.m,
  },
  subtitle: {
    ...theme.typography.bodyLarge,
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
  footer: {
    padding: theme.spacing.xl,
    paddingBottom: theme.spacing.xxxl,
    gap: theme.spacing.m,
  },
  button: {
    width: '100%',
  },
});
