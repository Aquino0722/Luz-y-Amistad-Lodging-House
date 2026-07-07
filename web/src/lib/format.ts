export interface CurrencyOptions {
  currency?: 'PEN' | 'USD' | 'EUR';
  locale?: string;
  decimals?: number;
}

export function formatCurrency(value: number, options: CurrencyOptions = {}): string {
  const { currency = 'PEN', locale = 'es-PE', decimals = 0 } = options;

  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export interface DateOptions {
  locale?: string;
  year?: 'numeric' | '2-digit';
  month?: 'numeric' | '2-digit' | 'long' | 'short' | 'narrow';
  day?: 'numeric' | '2-digit';
}

export function formatDate(
  value: Date | string | number,
  options: DateOptions = {},
): string {
  const { locale = 'es-PE', year = 'numeric', month = 'long', day = 'numeric' } = options;

  const date = value instanceof Date ? value : new Date(value);
  return new Intl.DateTimeFormat(locale, { year, month, day }).format(date);
}
