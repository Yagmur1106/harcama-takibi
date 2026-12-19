import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Expense } from '@/types/expense';
import { CATEGORY_META, RADIUS, SPACING, ThemeColors } from '@/constants/theme';
import { formatCurrency, formatDateTR } from '@/utils/format';

interface ExpenseCardProps {
  expense: Expense;
  colors: ThemeColors;
  onPress: (id: string) => void;
}

/**
 * FlatList icinde her bir harcama satirini gosteren tekrar kullanilabilir bilesen.
 */
export function ExpenseCard({ expense, colors, onPress }: ExpenseCardProps) {
  const meta = CATEGORY_META[expense.category];

  return (
    <Pressable
      onPress={() => onPress(expense.id)}
      accessibilityRole="button"
      accessibilityLabel={`${expense.title}, ${expense.category}, ${formatCurrency(
        expense.amount
      )}. Detayı görmek için dokunun.`}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          opacity: pressed ? 0.85 : 1,
        },
      ]}
    >
      <View
        style={[
          styles.iconCircle,
          { backgroundColor: `${meta.color}1A` },
        ]}
      >
        <Ionicons name={meta.icon} size={22} color={meta.color} />
      </View>

      <View style={styles.content}>
        <Text
          style={[styles.title, { color: colors.text }]}
          numberOfLines={1}
        >
          {expense.title}
        </Text>
        <View style={styles.metaRow}>
          <Text style={[styles.categoryText, { color: meta.color }]}>
            {expense.category}
          </Text>
          <Text style={[styles.dot, { color: colors.textMuted }]}>•</Text>
          <Text style={[styles.dateText, { color: colors.textMuted }]}>
            {formatDateTR(expense.date)}
          </Text>
        </View>
      </View>

      <View style={styles.right}>
        <Text style={[styles.amount, { color: colors.text }]}>
          -{formatCurrency(expense.amount)}
        </Text>
        <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    gap: SPACING.md,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    minWidth: 0,
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 2,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '600',
  },
  dot: {
    fontSize: 12,
  },
  dateText: {
    fontSize: 12,
  },
  right: {
    alignItems: 'flex-end',
    flexDirection: 'row',
    gap: 4,
  },
  amount: {
    fontSize: 15,
    fontWeight: '700',
  },
});
