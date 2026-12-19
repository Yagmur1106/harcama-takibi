/**
 * Harcama kategorileri.
 * Her kategoriye constants/theme.ts icinde renk ve ikon tanimlanir.
 */
export type ExpenseCategory =
  | 'Gıda'
  | 'Ulaşım'
  | 'Eğitim'
  | 'Fatura'
  | 'Eğlence'
  | 'Diğer';

/**
 * Tek bir harcama kaydinin veri yapisi.
 */
export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: ExpenseCategory;
  /** YYYY-AA-GG formatinda tarih, or. "2026-12-19" */
  date: string;
  note?: string;
}

/**
 * Formdan gelen yeni veya duzenlenen harcama verisi (id disinda).
 */
export type ExpenseInput = Omit<Expense, 'id'>;

/**
 * Liste siralama secenekleri.
 */
export type SortOption = 'date-desc' | 'date-asc' | 'amount-desc' | 'amount-asc';

/**
 * Uygulama temasi.
 */
export type ThemeMode = 'light' | 'dark';
