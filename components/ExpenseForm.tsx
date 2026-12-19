import React, { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ExpenseCategory, ExpenseInput } from '@/types/expense';
import {
  CATEGORIES,
  CATEGORY_META,
  RADIUS,
  SPACING,
  ThemeColors,
} from '@/constants/theme';
import { getTodayISO, isValidISODate, parseAmountInput } from '@/utils/format';

interface ExpenseFormProps {
  initialValues?: ExpenseInput;
  submitLabel: string;
  onSubmit: (data: ExpenseInput) => Promise<boolean>;
  resetOnSuccess?: boolean;
  colors: ThemeColors;
}

interface FormErrors {
  title?: string;
  amount?: string;
  date?: string;
}

/**
 * Ekleme ve duzenleme ekranlarinda ortak kullanilan kontrollu form (useState).
 * Bos veya gecersiz giriste alanin altinda anlasilir hata mesaji gosterir.
 */
export function ExpenseForm({
  initialValues,
  submitLabel,
  onSubmit,
  resetOnSuccess = false,
  colors,
}: ExpenseFormProps) {
  const [title, setTitle] = useState(initialValues?.title ?? '');
  const [amountText, setAmountText] = useState(
    initialValues ? String(initialValues.amount) : ''
  );
  const [category, setCategory] = useState<ExpenseCategory>(
    initialValues?.category ?? 'Gıda'
  );
  const [date, setDate] = useState(initialValues?.date ?? getTodayISO());
  const [note, setNote] = useState(initialValues?.note ?? '');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};

    if (!title.trim()) {
      nextErrors.title = 'Lütfen bir harcama başlığı yazın.';
    } else if (title.trim().length < 2) {
      nextErrors.title = 'Başlık en az 2 karakter olmalıdır.';
    }

    const parsedAmount = parseAmountInput(amountText);
    if (!amountText.trim()) {
      nextErrors.amount = 'Lütfen bir tutar girin.';
    } else if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      nextErrors.amount = 'Tutar sıfırdan büyük geçerli bir sayı olmalıdır.';
    }

    if (!isValidISODate(date)) {
      nextErrors.date = 'Tarih YYYY-AA-GG formatında olmalıdır (ör. 2026-12-19).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handlePressSubmit = async () => {
    if (!validate()) return;

    setIsSubmitting(true);
    const ok = await onSubmit({
      title: title.trim(),
      amount: Math.round(parseAmountInput(amountText) * 100) / 100,
      category,
      date: date.trim(),
      note: note.trim() || undefined,
    });
    setIsSubmitting(false);

    if (ok && resetOnSuccess) {
      setTitle('');
      setAmountText('');
      setCategory('Gıda');
      setDate(getTodayISO());
      setNote('');
      setErrors({});
    }
  };

  return (
    <View style={styles.form}>
      <View style={styles.field}>
        <Text style={[styles.label, { color: colors.text }]}>Başlık *</Text>
        <TextInput
          value={title}
          onChangeText={(text) => {
            setTitle(text);
            if (errors.title) setErrors((prev) => ({ ...prev, title: undefined }));
          }}
          placeholder="Örn. Market alışverişi"
          placeholderTextColor={colors.textMuted}
          style={[
            styles.input,
            {
              backgroundColor: colors.surface,
              color: colors.text,
              borderColor: errors.title ? colors.danger : colors.border,
            },
          ]}
        />
        {errors.title && (
          <Text style={[styles.errorText, { color: colors.danger }]}>
            {errors.title}
          </Text>
        )}
      </View>

      <View style={styles.field}>
        <Text style={[styles.label, { color: colors.text }]}>Tutar (₺) *</Text>
        <TextInput
          value={amountText}
          onChangeText={(text) => {
            setAmountText(text);
            if (errors.amount)
              setErrors((prev) => ({ ...prev, amount: undefined }));
          }}
          placeholder="Örn. 245,50"
          placeholderTextColor={colors.textMuted}
          keyboardType="decimal-pad"
          style={[
            styles.input,
            {
              backgroundColor: colors.surface,
              color: colors.text,
              borderColor: errors.amount ? colors.danger : colors.border,
            },
          ]}
        />
        {errors.amount && (
          <Text style={[styles.errorText, { color: colors.danger }]}>
            {errors.amount}
          </Text>
        )}
      </View>

      <View style={styles.field}>
        <Text style={[styles.label, { color: colors.text }]}>Kategori *</Text>
        <View style={styles.categoryGrid}>
          {CATEGORIES.map((cat) => {
            const isSelected = category === cat;
            const meta = CATEGORY_META[cat];
            return (
              <Pressable
                key={cat}
                onPress={() => setCategory(cat)}
                accessibilityRole="button"
                accessibilityState={{ selected: isSelected }}
                style={[
                  styles.categoryItem,
                  {
                    backgroundColor: isSelected
                      ? `${meta.color}1F`
                      : colors.surface,
                    borderColor: isSelected ? meta.color : colors.border,
                  },
                ]}
              >
                <Ionicons
                  name={meta.icon}
                  size={16}
                  color={isSelected ? meta.color : colors.textMuted}
                />
                <Text
                  style={[
                    styles.categoryLabel,
                    { color: isSelected ? meta.color : colors.text },
                  ]}
                >
                  {cat}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={styles.field}>
        <Text style={[styles.label, { color: colors.text }]}>
          Tarih (YYYY-AA-GG) *
        </Text>
        <TextInput
          value={date}
          onChangeText={(text) => {
            setDate(text);
            if (errors.date) setErrors((prev) => ({ ...prev, date: undefined }));
          }}
          placeholder="2026-12-19"
          placeholderTextColor={colors.textMuted}
          style={[
            styles.input,
            {
              backgroundColor: colors.surface,
              color: colors.text,
              borderColor: errors.date ? colors.danger : colors.border,
            },
          ]}
        />
        {errors.date && (
          <Text style={[styles.errorText, { color: colors.danger }]}>
            {errors.date}
          </Text>
        )}
      </View>

      <View style={styles.field}>
        <Text style={[styles.label, { color: colors.text }]}>
          Not (isteğe bağlı)
        </Text>
        <TextInput
          value={note}
          onChangeText={setNote}
          placeholder="Örn. Haftalık temel ihtiyaçlar"
          placeholderTextColor={colors.textMuted}
          multiline
          numberOfLines={3}
          textAlignVertical="top"
          style={[
            styles.input,
            styles.textArea,
            {
              backgroundColor: colors.surface,
              color: colors.text,
              borderColor: colors.border,
            },
          ]}
        />
      </View>

      <Pressable
        onPress={handlePressSubmit}
        disabled={isSubmitting}
        accessibilityRole="button"
        style={({ pressed }) => [
          styles.submitBtn,
          {
            backgroundColor: colors.primary,
            opacity: isSubmitting || pressed ? 0.85 : 1,
          },
        ]}
      >
        <Text style={[styles.submitText, { color: colors.white }]}>
          {isSubmitting ? 'Kaydediliyor...' : submitLabel}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: SPACING.lg,
  },
  field: {
    gap: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: 12,
    fontSize: 15,
  },
  textArea: {
    minHeight: 84,
  },
  errorText: {
    fontSize: 12,
    fontWeight: '500',
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  categoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: RADIUS.full,
    borderWidth: 1,
  },
  categoryLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
  submitBtn: {
    paddingVertical: 14,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    marginTop: SPACING.xs,
  },
  submitText: {
    fontSize: 15,
    fontWeight: '700',
  },
});
