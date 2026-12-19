import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useApp } from '@/context/AppContext';
import { ExpenseInput } from '@/types/expense';
import { MAX_CONTENT_WIDTH, SPACING } from '@/constants/theme';
import { ExpenseForm } from '@/components/ExpenseForm';

/**
 * Yeni harcama ekleme ekrani.
 * Form dogrulamasi ExpenseForm bileseninde yapilir; basarili kayitta listeye doner.
 */
export default function AddExpenseScreen() {
  const router = useRouter();
  const { addExpense, colors } = useApp();

  const handleAdd = async (data: ExpenseInput): Promise<boolean> => {
    const ok = await addExpense(data);
    if (ok) {
      router.replace('/');
    }
    return ok;
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.inner}>
          <Text style={[styles.subtitle, { color: colors.textMuted }]}>
            Harcama bilgilerini girin. Yıldızlı (*) alanlar zorunludur.
          </Text>
          <ExpenseForm
            submitLabel="Harcamayı Kaydet"
            onSubmit={handleAdd}
            resetOnSuccess
            colors={colors}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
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
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
  },
});
