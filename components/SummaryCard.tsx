import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { RADIUS, SPACING, ThemeColors } from '@/constants/theme';
import { formatCurrency } from '@/utils/format';

interface SummaryCardProps {
  totalSpent: number;
  monthlyBudget: number;
  itemCount: number;
  colors: ThemeColors;
}

/**
 * Toplam harcamayi, kalan butceyi ve ilerleme cubugunu gosteren ozet karti.
 */
export function SummaryCard({
  totalSpent,
  monthlyBudget,
  itemCount,
  colors,
}: SummaryCardProps) {
  const remaining = monthlyBudget - totalSpent;
  const isOverBudget = remaining < 0;
  const ratio = monthlyBudget > 0 ? Math.min(totalSpent / monthlyBudget, 1) : 0;
  const percent = monthlyBudget > 0 ? Math.round((totalSpent / monthlyBudget) * 100) : 0;

  const progressColor = isOverBudget
    ? colors.danger
    : percent >= 80
    ? colors.warning
    : colors.primary;

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <View style={styles.topRow}>
        <View>
          <Text style={[styles.label, { color: colors.textMuted }]}>
            Toplam Harcama
          </Text>
          <Text style={[styles.total, { color: colors.text }]}>
            {formatCurrency(totalSpent)}
          </Text>
        </View>
        <View
          style={[
            styles.badge,
            { backgroundColor: isOverBudget ? colors.dangerLight : colors.primaryLight },
          ]}
        >
          <Text
            style={[
              styles.badgeText,
              { color: isOverBudget ? colors.danger : colors.primary },
            ]}
          >
            {itemCount} kayıt
          </Text>
        </View>
      </View>

      <View
        style={[styles.progressTrack, { backgroundColor: colors.surfaceAlt }]}
      >
        <View
          style={[
            styles.progressFill,
            {
              width: `${ratio * 100}%`,
              backgroundColor: progressColor,
            },
          ]}
        />
      </View>

      <View style={styles.bottomRow}>
        <Text style={[styles.subText, { color: colors.textMuted }]}>
          Bütçe: {formatCurrency(monthlyBudget)} (%{percent})
        </Text>
        <Text
          style={[
            styles.remainingText,
            { color: isOverBudget ? colors.danger : colors.success },
          ]}
        >
          {isOverBudget
            ? `Limit ${formatCurrency(Math.abs(remaining))} aşıldı`
            : `Kalan: ${formatCurrency(remaining)}`}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  label: {
    fontSize: 13,
    marginBottom: 4,
  },
  total: {
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  progressTrack: {
    height: 10,
    borderRadius: RADIUS.full,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: RADIUS.full,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 6,
  },
  subText: {
    fontSize: 13,
  },
  remainingText: {
    fontSize: 13,
    fontWeight: '600',
  },
});
