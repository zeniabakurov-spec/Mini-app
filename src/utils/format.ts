import { Alert, Platform } from 'react-native';

/** Formats a price like "44 000 ₽". */
export function formatPrice(price: number): string {
  const rounded = Math.round(price);
  const withSpaces = String(rounded).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `${withSpaces} ₽`;
}

/** Russian plural forms: pluralize(2, 'товар', 'товара', 'товаров'). */
export function pluralize(count: number, one: string, few: string, many: string): string {
  const mod10 = count % 10;
  const mod100 = count % 100;

  if (mod10 === 1 && mod100 !== 11) {
    return one;
  }

  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return few;
  }

  return many;
}

/** Shows a short notice. Uses a native alert on iOS/Android and a browser dialog on web. */
export function showNotice(title: string, message?: string): void {
  if (Platform.OS === 'web') {
    const text = message ? `${title}\n\n${message}` : title;
    const browserAlert = (globalThis as { alert?: (value: string) => void }).alert;
    browserAlert?.(text);
    return;
  }

  Alert.alert(title, message);
}
