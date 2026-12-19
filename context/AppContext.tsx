import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Expense, ExpenseInput, ThemeMode } from '@/types/expense';
import { THEMES, ThemeColors } from '@/constants/theme';
import { generateId } from '@/utils/format';

// AsyncStorage anahtarlari (tek merkezde tanimli)
const STORAGE_KEYS = {
  expenses: '@harcama_takibi_expenses_v1',
  budget: '@harcama_takibi_budget_v1',
  theme: '@harcama_takibi_theme_v1',
};

const DEFAULT_BUDGET = 5000;

interface AppContextValue {
  expenses: Expense[];
  monthlyBudget: number;
  themeMode: ThemeMode;
  colors: ThemeColors;
  isLoading: boolean;
  error: string | null;
  clearError: () => void;
  retryLoad: () => Promise<void>;
  addExpense: (input: ExpenseInput) => Promise<boolean>;
  updateExpense: (id: string, input: ExpenseInput) => Promise<boolean>;
  deleteExpense: (id: string) => Promise<boolean>;
  getExpenseById: (id: string) => Expense | undefined;
  setMonthlyBudget: (amount: number) => Promise<boolean>;
  toggleTheme: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

/**
 * Uygulama geneli veri ve tema yonetimi (Context).
 * - Secmeli ozellik: Context ile tema (karanlik mod), butce ve harcama state'i.
 * - Veri kaynagi: AsyncStorage ile cihazda kalici saklama.
 * - Liste guncellemeleri push() kullanmadan map / filter / find ile yapilir.
 */
export function AppProvider({ children }: { children: React.ReactNode }) {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [monthlyBudget, setMonthlyBudgetState] = useState<number>(DEFAULT_BUDGET);
  const [themeMode, setThemeMode] = useState<ThemeMode>('light');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [storedExpenses, storedBudget, storedTheme] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEYS.expenses),
        AsyncStorage.getItem(STORAGE_KEYS.budget),
        AsyncStorage.getItem(STORAGE_KEYS.theme),
      ]);

      if (storedExpenses) {
        const parsed = JSON.parse(storedExpenses);
        if (Array.isArray(parsed)) {
          setExpenses(parsed);
        }
      }

      if (storedBudget) {
        const budgetNum = Number(storedBudget);
        if (Number.isFinite(budgetNum) && budgetNum > 0) {
          setMonthlyBudgetState(budgetNum);
        }
      }

      if (storedTheme === 'light' || storedTheme === 'dark') {
        setThemeMode(storedTheme);
      }
    } catch {
      setError(
        'Kayıtlı veriler okunurken bir sorun oluştu. Lütfen tekrar deneyin.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const persistExpenses = async (nextList: Expense[]): Promise<boolean> => {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.expenses, JSON.stringify(nextList));
      setExpenses(nextList);
      setError(null);
      return true;
    } catch {
      setError('Değişiklik cihaz hafızasına kaydedilemedi. Tekrar deneyin.');
      return false;
    }
  };

  // Ekleme: push() yerine spread operatoru ile yeni dizi olusturulur
  const addExpense = async (input: ExpenseInput): Promise<boolean> => {
    const newExpense: Expense = {
      id: generateId(),
      ...input,
    };
    const nextList = [newExpense, ...expenses];
    return persistExpenses(nextList);
  };

  // Guncelleme: map() ile yalnizca eslesen kayit yenilenir
  const updateExpense = async (
    id: string,
    input: ExpenseInput
  ): Promise<boolean> => {
    const nextList = expenses.map((item) =>
      item.id === id ? { ...item, ...input } : item
    );
    return persistExpenses(nextList);
  };

  // Silme: filter() ile eslesen kayit disarida birakilir
  const deleteExpense = async (id: string): Promise<boolean> => {
    const nextList = expenses.filter((item) => item.id !== id);
    return persistExpenses(nextList);
  };

  // Bulma: find() ile id'ye gore tek kayit getirilir
  const getExpenseById = (id: string): Expense | undefined => {
    return expenses.find((item) => item.id === id);
  };

  const setMonthlyBudget = async (amount: number): Promise<boolean> => {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.budget, String(amount));
      setMonthlyBudgetState(amount);
      setError(null);
      return true;
    } catch {
      setError('Aylık bütçe kaydedilemedi. Lütfen tekrar deneyin.');
      return false;
    }
  };

  const toggleTheme = async (): Promise<void> => {
    const nextTheme: ThemeMode = themeMode === 'light' ? 'dark' : 'light';
    setThemeMode(nextTheme);
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.theme, nextTheme);
    } catch {
      // Tema tercihi diske yazilamasa da mevcut oturumda calismaya devam eder.
    }
  };

  const value: AppContextValue = {
    expenses,
    monthlyBudget,
    themeMode,
    colors: THEMES[themeMode],
    isLoading,
    error,
    clearError: () => setError(null),
    retryLoad: loadData,
    addExpense,
    updateExpense,
    deleteExpense,
    getExpenseById,
    setMonthlyBudget,
    toggleTheme,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

/**
 * Alt bilesenlerin AppContext verilerine guvenli sekilde erismesini saglayan hook.
 */
export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp yalnızca AppProvider içinde kullanılabilir.');
  }
  return ctx;
}
