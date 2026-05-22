'use client';

type Props = {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
  suffix?: string;
};

export default function NumberInput({ label, value, onChange, min = 0, max, step, suffix }: Props) {
  const handle = (raw: string) => {
    const parsed = raw === '' ? 0 : Number(raw);
    if (Number.isNaN(parsed)) return;
    let v = parsed;
    if (v < min) v = min;
    if (typeof max === 'number' && v > max) v = max;
    onChange(v);
  };

  const isPercent = suffix === '%';
  const isCurrency = suffix === '$';
  const isYear = suffix === 'yr';

  return (
    <label className="block">
      <span className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
        {label}
        {isPercent && <span className="text-slate-400 dark:text-slate-500 font-normal"> (%)</span>}
        {isYear && <span className="text-slate-400 dark:text-slate-500 font-normal"> (years)</span>}
      </span>
      <div className="relative">
        {isCurrency && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-500 dark:text-slate-400 pointer-events-none font-semibold">
            $
          </span>
        )}
        <input
          type="number"
          value={value}
          onChange={e => handle(e.target.value)}
          min={min}
          max={max}
          step={step}
          className={`no-spin rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 py-2 w-full text-sm tabular-nums text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-100 dark:focus:ring-indigo-900 focus:border-indigo-500 dark:focus:border-indigo-400 ${
            isCurrency ? 'pl-7' : 'pl-3'
          } ${isPercent || isYear ? 'pr-10' : 'pr-3'}`}
        />
        {(isPercent || isYear) && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate-500 dark:text-slate-400 pointer-events-none font-semibold">
            {suffix}
          </span>
        )}
      </div>
    </label>
  );
}
