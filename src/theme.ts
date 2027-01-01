import type { Category } from './types';

export const colors = {
  background: '#F2F2F7',
  card: '#FFFFFF',
  text: '#1C1C1E',
  textSecondary: '#6E6E73',
  textTertiary: '#A1A1A6',
  accent: '#007AFF',
  accentSoft: '#E5F1FF',
  heart: '#FF3B30',
  heartSoft: '#FFECEB',
  border: '#E5E5EA',
  success: '#34C759',
  white: '#FFFFFF',
};

export const shadows = {
  card: {
    shadowColor: '#000000',
    shadowOpacity: 0.07,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  floating: {
    shadowColor: '#000000',
    shadowOpacity: 0.14,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
} as const;

export const categoryVisuals: Record<Category, { emoji: string; color: string }> = {
  Электроника: { emoji: '📱', color: '#E8F1FF' },
  Одежда: { emoji: '👕', color: '#FFF1E6' },
  'Для дома': { emoji: '🏠', color: '#E9F7EF' },
};
