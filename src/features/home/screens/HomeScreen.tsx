import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { theme } from '@theme';
import { useAuthStore } from '@store/useAuthStore';
import { AppHeader } from '@components';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '@navigation/types';

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Main'>;

const MOCK_STATS = [
  { id: '1', label: 'Documents', value: '14', icon: 'document-text' },
  { id: '2', label: 'Chats', value: '8', icon: 'chatbubbles' },
  { id: '3', label: 'Bills', value: '6', icon: 'receipt' },
  { id: '4', label: 'Unpaid', value: '2', icon: 'alert-circle', color: theme.colors.error },
];

export const HomeScreen = () => {
  const user = useAuthStore(state => state.user);
  const navigation = useNavigation<HomeScreenNavigationProp>();

  return (
    <View style={styles.container}>
      <AppHeader title="DocMind AI" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        <View style={styles.header}>
          <Text style={styles.greeting}>Welcome back,</Text>
          <Text style={styles.userName}>{user?.displayName}</Text>
        </View>

        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.actionCard} onPress={() => navigation.navigate('Upload')}>
            <View style={[styles.iconCircle, { backgroundColor: theme.colors.primaryLight + '20' }]}>
              <Icon name="cloud-upload" size={24} color={theme.colors.primary} />
            </View>
            <Text style={styles.actionText}>Upload Doc</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCard} onPress={() => navigation.navigate('ScanBill')}>
            <View style={[styles.iconCircle, { backgroundColor: theme.colors.secondary + '20' }]}>
              <Icon name="scan" size={24} color={theme.colors.secondary} />
            </View>
            <Text style={styles.actionText}>Scan Bill</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCard}>
            <View style={[styles.iconCircle, { backgroundColor: theme.colors.warning + '20' }]}>
              <Icon name="sparkles" size={24} color={theme.colors.warning} />
            </View>
            <Text style={styles.actionText}>Ask AI</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Overview</Text>
        <View style={styles.statsGrid}>
          {MOCK_STATS.map(stat => (
            <View key={stat.id} style={styles.statCard}>
              <Icon name={stat.icon} size={20} color={stat.color || theme.colors.textSecondary} />
              <View>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Recent Activity</Text>
        <View style={styles.emptyActivityCard}>
          <Icon name="file-tray" size={32} color={theme.colors.inactive} />
          <Text style={styles.emptyText}>No recent activity</Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContent: {
    padding: theme.spacing.m,
  },
  header: {
    marginBottom: theme.spacing.l,
  },
  greeting: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
  },
  userName: {
    ...theme.typography.h2,
    color: theme.colors.text,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.xl,
  },
  actionCard: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.m,
    marginHorizontal: theme.spacing.xs,
    borderRadius: theme.radius.m,
    ...theme.shadows.sm,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.s,
  },
  actionText: {
    ...theme.typography.captionSemibold,
    color: theme.colors.text,
  },
  sectionTitle: {
    ...theme.typography.h3,
    color: theme.colors.text,
    marginBottom: theme.spacing.m,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.xl,
  },
  statCard: {
    width: '48%',
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.m,
    borderRadius: theme.radius.m,
    marginBottom: theme.spacing.s,
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.m,
    ...theme.shadows.sm,
  },
  statValue: {
    ...theme.typography.h3,
    color: theme.colors.text,
  },
  statLabel: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
  },
  emptyActivityCard: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.xl,
    borderRadius: theme.radius.m,
    alignItems: 'center',
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  emptyText: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.s,
  },
});
