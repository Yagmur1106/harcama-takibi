import React from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ExpenseCategory, SortOption } from '@/types/expense';
import { CATEGORIES, RADIUS, SPACING, ThemeColors } from '@/constants/theme';

interface FilterBarProps {
  searchQuery: string;
  onChangeSearch: (text: string) => void;
  selectedCategory: ExpenseCategory | 'Tümü';
  onSelectCategory: (category: ExpenseCategory | 'Tümü') => void;
  sortBy: SortOption;
  onChangeSort: (sort: SortOption) => void;
  colors: ThemeColors;
}

const SORT_OPTIONS: { key: SortOption; label: string }[] = [
  { key: 'date-desc', label: 'En yeni' },
  { key: 'date-asc', label: 'En eski' },
  { key: 'amount-desc', label: 'En yüksek' },
  { key: 'amount-asc', label: 'En düşük' },
];

/**
 * Arama kutusu, kategori filtresi ve siralama seceneklerini iceren bilesen.
 */
export function FilterBar({
  searchQuery,
  onChangeSearch,
  selectedCategory,
  onSelectCategory,
  sortBy,
  onChangeSort,
  colors,
}: FilterBarProps) {
  const categoriesWithAll: (ExpenseCategory | 'Tümü')[] = ['Tümü', ...CATEGORIES];

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.searchBox,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        <Ionicons name="search-outline" size={18} color={colors.textMuted} />
        <TextInput
          value={searchQuery}
          onChangeText={onChangeSearch}
          placeholder="Harcama veya not ara..."
          placeholderTextColor={colors.textMuted}
          style={[styles.searchInput, { color: colors.text }]}
          accessibilityLabel="Harcama ara"
          returnKeyType="search"
        />
        {searchQuery.length > 0 && (
          <Pressable
            onPress={() => onChangeSearch('')}
            accessibilityRole="button"
            accessibilityLabel="Aramayı temizle"
            hitSlop={8}
          >
            <Ionicons name="close-circle" size={18} color={colors.textMuted} />
          </Pressable>
        )}
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipRow}
      >
        {categoriesWithAll.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <Pressable
              key={cat}
              onPress={() => onSelectCategory(cat)}
              accessibilityRole="button"
              accessibilityState={{ selected: isActive }}
              style={[
                styles.chip,
                {
                  backgroundColor: isActive ? colors.primary : colors.surface,
                  borderColor: isActive ? colors.primary : colors.border,
                },
              ]}
            >
              <Text
                style={[
                  styles.chipText,
                  { color: isActive ? colors.white : colors.text },
                ]}
              >
                {cat}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.sortRow}
      >
        <Text style={[styles.sortLabel, { color: colors.textMuted }]}>
          Sırala:
        </Text>
        {SORT_OPTIONS.map((opt) => {
          const isActive = sortBy === opt.key;
          return (
            <Pressable
              key={opt.key}
              onPress={() => onChangeSort(opt.key)}
              accessibilityRole="button"
              accessibilityState={{ selected: isActive }}
              style={[
                styles.sortChip,
                {
                  backgroundColor: isActive
                    ? colors.primaryLight
                    : colors.surfaceAlt,
                },
              ]}
            >
              <Text
                style={[
                  styles.sortChipText,
                  { color: isActive ? colors.primary : colors.textMuted },
                ]}
              >
                {opt.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: SPACING.sm,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    height: 44,
    gap: SPACING.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 8,
  },
  chipRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    paddingVertical: 2,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: RADIUS.full,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
  },
  sortRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sortLabel: {
    fontSize: 12,
    fontWeight: '600',
    marginRight: 2,
  },
  sortChip: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: RADIUS.sm,
  },
  sortChipText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
