import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { theme } from '@theme';
import { AppHeader } from '@components';
import Icon from 'react-native-vector-icons/Ionicons';

const MOCK_BILLS = [
  { id: '1', vendor: 'AWS Services', date: '2023-10-15', amount: '$432.50', status: 'unpaid' },
  { id: '2', vendor: 'WeWork Office', date: '2023-10-01', amount: '$1,200.00', status: 'paid' },
  { id: '3', vendor: 'Adobe Creative Cloud', date: '2023-09-28', amount: '$54.90', status: 'paid' },
];

export const BillsScreen = () => {
  const renderItem = ({ item }: { item: typeof MOCK_BILLS[0] }) => (
    <View style={styles.billCard}>
      <View style={styles.billIcon}>
        <Icon name="receipt" size={24} color={theme.colors.primary} />
      </View>
      <View style={styles.billInfo}>
        <Text style={styles.vendorName}>{item.vendor}</Text>
        <Text style={styles.billDate}>Due: {item.date}</Text>
      </View>
      <View style={styles.billRight}>
        <Text style={styles.amount}>{item.amount}</Text>
        <View style={[
          styles.statusBadge, 
          { backgroundColor: item.status === 'paid' ? theme.colors.secondary + '20' : theme.colors.error + '20' }
        ]}>
          <Text style={[
            styles.statusText,
            { color: item.status === 'paid' ? theme.colors.secondary : theme.colors.error }
          ]}>
            {item.status.toUpperCase()}
          </Text>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <AppHeader title="Bills & Invoices" rightIcon="filter" />
      <FlatList
        data={MOCK_BILLS}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  listContent: {
    padding: theme.spacing.m,
  },
  billCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.m,
    borderRadius: theme.radius.m,
    ...theme.shadows.sm,
  },
  billIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.colors.primaryLight + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.m,
  },
  billInfo: {
    flex: 1,
  },
  vendorName: {
    ...theme.typography.bodySemibold,
    color: theme.colors.text,
  },
  billDate: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    marginTop: 4,
  },
  billRight: {
    alignItems: 'flex-end',
  },
  amount: {
    ...theme.typography.h3,
    color: theme.colors.text,
  },
  statusBadge: {
    marginTop: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: theme.radius.pill,
  },
  statusText: {
    ...theme.typography.smallSemibold,
  },
  separator: {
    height: theme.spacing.m,
  },
});
