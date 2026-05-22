// Locale-aware formatters using Intl.NumberFormat.

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

const currencyPrecise = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 2,
});

const percent = new Intl.NumberFormat('en-US', {
  style: 'percent',
  minimumFractionDigits: 1,
  maximumFractionDigits: 2,
});

const number = new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 1,
});

export function fmtCurrency(v: number, opts?: { precise?: boolean }): string {
  if (!Number.isFinite(v)) return '—';
  return opts?.precise ? currencyPrecise.format(v) : currency.format(v);
}

export function fmtPercent(v: number): string {
  if (!Number.isFinite(v)) return '—';
  return percent.format(v / 100);
}

export function fmtNumber(v: number): string {
  if (!Number.isFinite(v)) return '—';
  return number.format(v);
}
