import React, { useState } from 'react';
import {
  ActivityIndicator,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '@/context/AppContext';
import { ExpenseInput } from '@/types/expense';
import { MAX_CONTENT_WIDTH, RADIUS, SPACING } from '@/constants/theme';
import { ExpenseForm } from '@/components/ExpenseForm';
import { EmptyState } from '@/components/EmptyState';

/**
 * Parametreyle acilan detay / duzenleme / silme ekrani: /harcama/[id]
 * Hem web hem mobilde sorunsuz calismasi icin silme onayinda Modal kullanilir.
 */
export default function ExpenseDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { getExpenseById, updateExpense, deleteExpense, isLoading, colors } =
    useApp();

  const [confirmVisible, setConfirmVisible] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const expense = id ? getExpenseById(String(id)) : undefined;

  if (isLoading) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (!expense) {
    return (
      <View
        style={[
          styles.container,
          { backgroundColor: colors.background, padding: SPACING.lg },
        ]}
      >
        <View style={styles.inner}>
          <EmptyState
            icon="document-text-outline"
            title="Harcama bulunamadı"
            description="Bu kayıt silinmiş veya bağlantı geçersiz olabilir."
            actionLabel="Listeye dön"
            onAction={() => router.replace('/')}
            colors={colors}
          />
        </View>
      </View>
    );
  }

  const handleUpdate = async (data: ExpenseInput): Promise<boolean> => {
    const ok = await updateExpense(expense.id, data);
    if (ok) {
      router.replace('/');
    }
    return ok;
  };

  const handleConfirmDelete = async () => {
    setIsDeleting(true);
    const ok = await deleteExpense(expense.id);
    setIsDeleting(false);
    setConfirmVisible(false);
    if (ok) {
      router.replace('/');
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Stack.Screen
        options={{
          title: 'Harcama Düzenle',
          headerRight: () => (
            <Pressable
              onPress={() => setConfirmVisible(true)}
              accessibilityRole="button"
              accessibilityLabel="Bu harcamayı sil"
              hitSlop={10}
              style={{ marginRight: 4 }}
            >
              <Ionicons name="trash-outline" size={22} color={colors.danger} />
            </Pressable>
          ),
        }}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.inner}>
          <ExpenseForm
            initialValues={{
              title: expense.title,
              amount: expense.amount,
              category: expense.category,
              date: expense.date,
              note: expense.note,
            }}
            submitLabel="Değişiklikleri Kaydet"
            onSubmit={handleUpdate}
            colors={colors}
          />

          <Pressable
            onPress={() => setConfirmVisible(true)}
            accessibilityRole="button"
            style={[
              styles.deleteBtn,
              {
                backgroundColor: colors.dangerLight,
                borderColor: colors.danger,
              },
            ]}
          >
            <Ionicons name="trash-outline" size={18} color={colors.danger} />
            <Text style={[styles.deleteText, { color: colors.danger }]}>
              Harcamayı Sil
            </Text>
          </Pressable>
        </View>
      </ScrollView>

      {/* Web ve mobil uyumlu silme onay penceresi */}
      <Modal
        visible={confirmVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setConfirmVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View
            style={[
              styles.modalCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Text style={[styles.modalTitle, { color: colors.text }]}>
              Harcama silinsin mi?
            </Text>
            <Text style={[styles.modalDesc, { color: colors.textMuted }]}>
              "{expense.title}" kaydı kalıcı olarak silinecek. Bu işlem geri
              alınamaz.
            </Text>
            <View style={styles.modalActions}>
              <Pressable
                onPress={() => setConfirmVisible(false)}
                accessibilityRole="button"
                style={[
                  styles.modalBtn,
                  { backgroundColor: colors.surfaceAlt },
                ]}
              >
                <Text style={[styles.modalBtnText, { color: colors.text }]}>
                  Vazgeç
                </Text>
              </Pressable>
              <Pressable
                onPress={handleConfirmDelete}
                disabled={isDeleting}
                accessibilityRole="button"
                style={[
                  styles.modalBtn,
                  { backgroundColor: colors.danger },
                ]}
              >
                <Text style={[styles.modalBtnText, { color: colors.white }]}>
                  {isDeleting ? 'Siliniyor...' : 'Evet, Sil'}
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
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
  deleteBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    paddingVertical: 13,
    borderRadius: RADIUS.md,
    borderWidth: 1,
  },
  deleteText: {
    fontSize: 15,
    fontWeight: '700',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.lg,
  },
  modalCard: {
    width: '100%',
    maxWidth: 380,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  modalDesc: {
    fontSize: 14,
    lineHeight: 20,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: SPACING.sm,
    marginTop: SPACING.xs,
  },
  modalBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: RADIUS.md,
  },
  modalBtnText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
