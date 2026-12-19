import React, { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useApp } from '@/context/AppContext';
import { ExpenseCategory, SortOption } from '@/types/expense';
import { MAX_CONTENT_WIDTH, SPACING } from '@/constants/theme';
import { SummaryCard } from '@/components/SummaryCard';
import { FilterBar } from '@/components/FilterBar';
import { ExpenseCard } from '@/components/ExpenseCard';
import { EmptyState } from '@/components/EmptyState';

/**
 * Ana ekran: toplam ozet, arama/filtre/siralama ve FlatList ile harcama listesi.
 * Yukleniyor, hata ve bos liste durumlarinin hepsini ayri ayri gosterir.
 */
export default function ExpensesScreen() {
  const router = useRouter();
  const { expenses, monthlyBudget, colors, isLoading, error, retryLoad } =
    useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<
    ExpenseCategory | 'Tümü'
  >('Tümü');
  const [sortBy, setSortBy] = useState<SortOption>('date-desc');

  // Filtrelenmis ve siralanmis liste (orijinal dizi degistirilmez)
  const filteredExpenses = useMemo(() => {
    const query = searchQuery.trim().toLocaleLowerCase('tr-TR');

    const filtered = expenses.filter((item) => {
      const matchesCategory =
        selectedCategory === 'Tümü' || item.category === selectedCategory;
      const matchesSearch =
        !query ||
        item.title.toLocaleLowerCase('tr-TR').includes(query) ||
        (item.note ?? '').toLocaleLowerCase('tr-TR').includes(query);
      return matchesCategory && matchesSearch;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'date-desc') return b.date.localeCompare(a.date);
      if (sortBy === 'date-asc') return a.date.localeCompare(b.date);
      if (sortBy === 'amount-desc') return b.amount - a.amount;
      return a.amount - b.amount;
    });
  }, [expenses, searchQuery, selectedCategory, sortBy]);

  const totalSpent = useMemo(
    () => expenses.reduce((sum, item) => sum + item.amount, 0),
    [expenses]
  );

  // 1) Yukleniyor durumu
  if (isLoading) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={[styles.loadingText, { color: colors.textMuted }]}>
          Harcamalar yükleniyor...
        </Text>
      </View>
    );
  }

  // 2) Hata durumu
  if (error && expenses.length === 0) {
    return (
      <View
        style={[
          styles.container,
          { backgroundColor: colors.background, padding: SPACING.lg },
        ]}
      >
        <View style={styles.inner}>
          <EmptyState
            icon="alert-circle-outline"
            title="Veriler yüklenemedi"
            description={error}
            actionLabel="Tekrar dene"
            onAction={retryLoad}
            colors={colors}
            isError
          />
        </View>
      </View>
    );
  }

  const hasActiveFilter =
    searchQuery.trim().length > 0 || selectedCategory !== 'Tümü';

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={filteredExpenses}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={{ height: SPACING.sm }} />}
        ListHeaderComponent={
          <View style={styles.header}>
            <SummaryCard
              totalSpent={totalSpent}
              monthlyBudget={monthlyBudget}
              itemCount={expenses.length}
              colors={colors}
            />
            {error && (
              <Text style={[styles.inlineError, { color: colors.danger }]}>
                {error}
              </Text>
            )}
            <FilterBar
              searchQuery={searchQuery}
              onChangeSearch={setSearchQuery}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              sortBy={sortBy}
              onChangeSort={setSortBy}
              colors={colors}
            />
          </View>
        }
        renderItem={({ item }) => (
          <ExpenseCard
            expense={item}
            colors={colors}
            onPress={(id) => router.push(`/harcama/${id}`)}
          />
        )}
        // 3) Bos liste ve arama sonucu yok durumlari
        ListEmptyComponent={
          hasActiveFilter ? (
            <EmptyState
              icon="search-outline"
              title="Eşleşen harcama yok"
              description="Arama kelimesini veya seçili kategoriyi değiştirerek tekrar deneyin."
              actionLabel="Filtreleri temizle"
              onAction={() => {
                setSearchQuery('');
                setSelectedCategory('Tümü');
              }}
              colors={colors}
            />
          ) : (
            <EmptyState
              icon="wallet-outline"
              title="Henüz harcama eklemediniz"
              description="İlk harcamanızı ekleyerek bütçenizi takip etmeye başlayın."
              actionLabel="İlk harcamayı ekle"
              onAction={() => router.push('/ekle')}
              colors={colors}
            />
          )
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  inner: {
    width: '100%',
    maxWidth: MAX_CONTENT_WIDTH,
    alignSelf: 'center',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.md,
  },
  loadingText: {
    fontSize: 14,
  },
  listContent: {
    width: '100%',
    maxWidth: MAX_CONTENT_WIDTH,
    alignSelf: 'center',
    padding: SPACING.lg,
    paddingBottom: SPACING.xl * 2,
  },
  header: {
    gap: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  inlineError: {
    fontSize: 13,
    fontWeight: '500',
  },
});
