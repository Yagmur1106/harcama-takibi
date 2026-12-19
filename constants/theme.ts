import { ComponentProps } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { ExpenseCategory, ThemeMode } from '@/types/expense';

export interface ThemeColors {
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  textMuted: string;
  border: string;
  primary: string;
  primaryLight: string;
  danger: string;
  dangerLight: string;
  warning: string;
  success: string;
  white: string;
}

/**
 * Acik ve koyu tema renk paleti.
 * StyleSheet icinde tutarli renk kullanimi saglar.
 */
export const THEMES: Record<ThemeMode, ThemeColors> = {
  light: {
    background: '#F4F6F8',
    surface: '#FFFFFF',
    surfaceAlt: '#EEF2F6',
    text: '#111827',
    textMuted: '#6B7280',
    border: '#E5E7EB',
    primary: '#0F766E',
    primaryLight: '#CCFBF1',
    danger: '#DC2626',
    dangerLight: '#FEE2E2',
    warning: '#D97706',
    success: '#059669',
    white: '#FFFFFF',
  },
  dark: {
    background: '#0F172A',
    surface: '#1E293B',
    surfaceAlt: '#334155',
    text: '#F8FAFC',
    textMuted: '#94A3B8',
    border: '#334155',
    primary: '#2DD4BF',
    primaryLight: '#115E59',
    danger: '#F87171',
    dangerLight: '#7F1D1D',
    warning: '#FBBF24',
    success: '#34D399',
    white: '#FFFFFF',
  },
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
};

export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  full: 999,
};

export const MAX_CONTENT_WIDTH = 720;

export const CATEGORIES: ExpenseCategory[] = [
  'Gıda',
  'Ulaşım',
  'Eğitim',
  'Fatura',
  'Eğlence',
  'Diğer',
];

type IoniconName = ComponentProps<typeof Ionicons>['name'];

export const CATEGORY_META: Record<
  ExpenseCategory,
  { color: string; icon: IoniconName }
> = {
  Gıda: { color: '#EA580C', icon: 'restaurant-outline' },
  Ulaşım: { color: '#2563EB', icon: 'bus-outline' },
  Eğitim: { color: '#7C3AED', icon: 'book-outline' },
  Fatura: { color: '#0F766E', icon: 'receipt-outline' },
  Eğlence: { color: '#DB2777', icon: 'game-controller-outline' },
  Diğer: { color: '#64748B', icon: 'pricetag-outline' },
};
