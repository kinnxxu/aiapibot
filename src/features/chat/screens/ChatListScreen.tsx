import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { theme } from '@theme';
import { AppHeader } from '@components';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';

const MOCK_CHATS = [
  { id: '1', title: 'Q3 Financial Report Analysis', date: 'Oct 24', docs: 2, provider: 'OpenAI GPT-4' },
  { id: '2', title: 'Vendor Contracts Summary', date: 'Oct 22', docs: 5, provider: 'Claude 3.5' },
];

export const ChatListScreen = () => {
  const navigation = useNavigation<any>();

  const renderItem = ({ item }: { item: typeof MOCK_CHATS[0] }) => (
    <TouchableOpacity 
      style={styles.chatCard}
      onPress={() => navigation.navigate('ChatDetail', { id: item.id })}
    >
      <View style={styles.chatIcon}>
        <Icon name="chatbubbles" size={24} color={theme.colors.primary} />
      </View>
      <View style={styles.chatInfo}>
        <Text style={styles.chatTitle}>{item.title}</Text>
        <Text style={styles.chatMeta}>{item.docs} documents • {item.provider}</Text>
      </View>
      <Text style={styles.dateLabel}>{item.date}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <AppHeader title="Conversations" rightIcon="add" onRightPress={() => {}} />
      <FlatList
        data={MOCK_CHATS}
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
  chatCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.m,
    borderRadius: theme.radius.m,
    ...theme.shadows.sm,
  },
  chatIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.colors.primaryLight + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.m,
  },
  chatInfo: {
    flex: 1,
  },
  chatTitle: {
    ...theme.typography.bodySemibold,
    color: theme.colors.text,
    marginBottom: 4,
  },
  chatMeta: {
    ...theme.typography.small,
    color: theme.colors.textSecondary,
  },
  dateLabel: {
    ...theme.typography.caption,
    color: theme.colors.textTertiary,
  },
  separator: {
    height: theme.spacing.m,
  },
});
