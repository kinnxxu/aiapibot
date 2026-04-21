import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '@theme';

export const ForgotPasswordScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>ForgotPasswordScreen</Text>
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
