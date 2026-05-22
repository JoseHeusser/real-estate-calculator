'use client';

import { ReactNode } from 'react';

type Tone = 'positive' | 'negative' | 'neutral' | 'highlight';

type Props = {
  label: string;
  value: string;
  sub?: string;
  tone?: Tone;
  badge?: ReactNode;
};

const TONE_STYLES: Record<Tone, { bg: string; border: string; value: string; label: string }> = {
  positive:  { bg: 'bg-emerald-50 dark:bg-emerald-950/40', border: 'border-emerald-200 dark:border-emerald-900', value: 'text-emerald-700 dark:text-emerald-300', label: 'text-emerald-700/70 dark:text-emerald-400/80' },
  negative:  { bg: 'bg-rose-50 dark:bg-rose-950/40',       border: 'border-rose-200 dark:border-rose-900',       value: 'text-rose-700 dark:text-rose-300',       label: 'text-rose-700/70 dark:text-rose-400/80' },
  neutral:   { bg: 'bg-slate-50 dark:bg-slate-900',        border: 'border-slate-200 dark:border-slate-800',     value: 'text-slate-900 dark:text-slate-100',     label: 'text-slate-500 dark:text-slate-400' },
  highlight: { bg: 'bg-indigo-50 dark:bg-indigo-950/40',   border: 'border-indigo-200 dark:border-indigo-900',   value: 'text-indigo-700 dark:text-indigo-300',   label: 'text-indigo-700/70 dark:text-indigo-400/80' },
};

export default function ResultCard({ label, value, sub, tone = 'neutral', badge }: Props) {
  const s = TONE_STYLES[tone];
  return (
    <div className={`rounded-2xl p-5 border ${s.bg} ${s.border}`}>
      <div className="flex items-center justify-between">
        <p className={`text-[11px] font-semibold uppercase tracking-wider ${s.label}`}>{label}</p>
        {badge}
      </div>
      <p className={`text-2xl font-bold mt-2 tabular-nums ${s.value}`}>{value}</p>
      {sub && <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{sub}</p>}
    </div>
  );
}
