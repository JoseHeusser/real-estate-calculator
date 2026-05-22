// Locale-aware formatters using Intl.NumberFormat.

export type Currency = 'USD' | 'EUR' | 'GBP' | 'CHF' | 'CAD' | 'AUD' | 'JPY' | 'CLP';

const CURRENCY_LOCALE: Record<Currency, string> = {
  USD: 'en-US',
  EUR: 'de-DE',
  GBP: 'en-GB',
  CHF: 'de-CH',
  CAD: 'en-CA',
  AUD: 'en-AU',
  JPY: 'ja-JP',
  CLP: 'es-CL',
};

export const CURRENCY_LABEL: Record<Currency, string> = {
  USD: 'USD · $',
  EUR: 'EUR · €',
  GBP: 'GBP · £',
  CHF: 'CHF · Fr',
  CAD: 'CAD · $',
  AUD: 'AUD · $',
  JPY: 'JPY · ¥',
  CLP: 'CLP · $',
};

export const CURRENCY_SYMBOL: Record<Currency, string> = {
  USD: '$',
  EUR: '€',
  GBP: '£',
  CHF: 'Fr',
  CAD: '$',
  AUD: '$',
  JPY: '¥',
  CLP: '$',
};

function makeCurrencyFormatter(currency: Currency, precise: boolean): Intl.NumberFormat {
  // JPY and CLP have no decimals by convention.
  const noDecimal = currency === 'JPY' || currency === 'CLP';
  return new Intl.NumberFormat(CURRENCY_LOCALE[currency], {
    style: 'currency',
    currency,
    maximumFractionDigits: noDecimal ? 0 : precise ? 2 : 0,
  });
}

export function fmtCurrency(v: number, currency: Currency, opts?: { precise?: boolean }): string {
  if (!Number.isFinite(v)) return '—';
  return makeCurrencyFormatter(currency, opts?.precise ?? false).format(v);
}

const percent = new Intl.NumberFormat('en-US', {
  style: 'percent',
  minimumFractionDigits: 1,
  maximumFractionDigits: 2,
});

const number = new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 1,
});

export function fmtPercent(v: number): string {
  if (!Number.isFinite(v)) return '—';
  return percent.format(v / 100);
}

export function fmtNumber(v: number): string {
  if (!Number.isFinite(v)) return '—';
  return number.format(v);
}
