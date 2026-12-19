import React, { useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '@/context/AppContext';
import {
  CATEGORIES,
  CATEGORY_META,
  MAX_CONTENT_WIDTH,
  RADIUS,
  SPACING,
} from '@/constants/theme';
import { formatCurrency, parseAmountInput } from '@/utils/format';

/**
 * Ozet ve Ayarlar ekrani:
 * - Kategori bazli toplam harcamalar ve oran cubuklari
 * - Aylik butce limiti guncelleme
 * - Karanlik mod / Aydinlik mod secimi
 */
export default function SummaryScreen() {
  const {
    expenses,
    monthlyBudget,
    setMonthlyBudget,
    themeMode,
    toggleTheme,
    colors,
  } = useApp();

  const [budgetInput, setBudgetInput] = useState(String(monthlyBudget));
  const [budgetError, setBudgetError] = useState<string | null>(null);
  const [budgetSaved, setBudgetSaved] = useState(false);

  const totalSpent = useMemo(
    () => expenses.reduce((sum, item) => sum + item.amount, 0),
    [expenses]
  );

  const categoryTotals = useMemo(() => {
    return CATEGORIES.map((category) => {
      const sum = expenses
        .filter((item) => item.category === category)
        .reduce((acc, item) => acc + item.amount, 0);
      const percent = totalSpent > 0 ? (sum / totalSpent) * 100 : 0;
      return { category, sum, percent };
    }).sort((a, b) => b.sum - a.sum);
  }, [expenses, totalSpent]);

  const handleSaveBudget = async () => {
    const parsed = parseAmountInput(budgetInput);
    if (!budgetInput.trim() || !Number.isFinite(parsed) || parsed <= 0) {
      setBudgetError('Lütfen sıfırdan büyük geçerli bir bütçe girin.');
      setBudgetSaved(false);
      return;
    }

    setBudgetError(null);
    const ok = await setMonthlyBudget(Math.round(parsed * 100) / 100);
    if (ok) {
      setBudgetSaved(true);
      setTimeout(() => setBudgetSaved(false), 2500);
    }
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
    >
      <View style={styles.inner}>
        {/* Kategori dagilimi */}
        <View
          style={[
            styles.card,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Kategori Dağılımı
          </Text>
          {totalSpent === 0 ? (
            <Text style={[styles.muted, { color: colors.textMuted }]}>
              Dağılımı görmek için önce harcama ekleyin.
            </Text>
          ) : (
            <View style={styles.categoryList}>
              {categoryTotals.map(({ category, sum, percent }) => {
                const meta = CATEGORY_META[category];
                return (
                  <View key={category} style={styles.categoryRow}>
                    <View style={styles.categoryTop}>
                      <View style={styles.categoryNameWrap}>
                        <Ionicons
                          name={meta.icon}
                          size={16}
                          color={meta.color}
                        />
                        <Text
                          style={[styles.categoryName, { color: colors.text }]}
                        >
                          {category}
                        </Text>
                      </View>
                      <Text
                        style={[styles.categoryValue, { color: colors.text }]}
                      >
                        {formatCurrency(sum)} (%{Math.round(percent)})
                      </Text>
                    </View>
                    <View
                      style={[
                        styles.barTrack,
                        { backgroundColor: colors.surfaceAlt },
                      ]}
                    >
                      <View
                        style={[
                          styles.barFill,
                          {
                            width: `${percent}%`,
                            backgroundColor: meta.color,
                          },
                        ]}
                      />
                    </View>
                  </View>
                );
              })}
            </View>
          )}
        </View>

        {/* Aylik butce ayari */}
        <View
          style={[
            styles.card,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Aylık Bütçe Limiti
          </Text>
          <View style={styles.budgetRow}>
            <TextInput
              value={budgetInput}
              onChangeText={(text) => {
                setBudgetInput(text);
                if (budgetError) setBudgetError(null);
              }}
              keyboardType="decimal-pad"
              placeholder="Örn. 5000"
              placeholderTextColor={colors.textMuted}
              accessibilityLabel="Aylık bütçe limiti"
              style={[
                styles.input,
                {
                  backgroundColor: colors.background,
                  color: colors.text,
                  borderColor: budgetError ? colors.danger : colors.border,
                },
              ]}
            />
            <Pressable
              onPress={handleSaveBudget}
              accessibilityRole="button"
              style={[styles.saveBtn, { backgroundColor: colors.primary }]}
            >
              <Text style={[styles.saveBtnText, { color: colors.white }]}>
                Kaydet
              </Text>
            </Pressable>
          </View>
          {budgetError && (
            <Text style={[styles.errorText, { color: colors.danger }]}>
              {budgetError}
            </Text>
          )}
          {budgetSaved && (
            <Text style={[styles.successText, { color: colors.success }]}>
              Bütçe güncellendi.
            </Text>
          )}
        </View>

        {/* Gorunum ayari */}
        <View
          style={[
            styles.card,
            styles.rowCard,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <View style={styles.rowTextWrap}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Karanlık Mod
            </Text>
            <Text style={[styles.muted, { color: colors.textMuted }]}>
              Uygulama genelinde koyu renk paletini kullanır.
            </Text>
          </View>
          <Switch
            value={themeMode === 'dark'}
            onValueChange={toggleTheme}
            accessibilityLabel="Karanlık modu aç veya kapat"
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor={colors.white}
          />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xl * 2,
  },
  inner: {
    width: '100%',
    maxWidth: MAX_CONTENT_WIDTH,
    alignSelf: 'center',
    gap: SPACING.lg,
  },
  card: {
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  rowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowTextWrap: {
    flex: 1,
    paddingRight: SPACING.md,
    gap: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  muted: {
    fontSize: 13,
    lineHeight: 18,
  },
  categoryList: {
    gap: SPACING.md,
  },
  categoryRow: {
    gap: 6,
  },
  categoryTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryNameWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  categoryName: {
    fontSize: 14,
    fontWeight: '600',
  },
  categoryValue: {
    fontSize: 13,
    fontWeight: '600',
  },
  barTrack: {
    height: 8,
    borderRadius: RADIUS.full,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: RADIUS.full,
  },
  budgetRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: 10,
    fontSize: 15,
  },
  saveBtn: {
    paddingHorizontal: 18,
    borderRadius: RADIUS.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveBtnText: {
    fontSize: 14,
    fontWeight: '700',
  },
  errorText: {
    fontSize: 12,
    fontWeight: '500',
  },
  successText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
