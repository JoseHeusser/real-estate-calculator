'use client';

import { Inputs } from '@/app/lib/calculations';
import { FIELD_CONSTRAINTS } from '@/app/lib/defaults';
import NumberInput from './NumberInput';

type Props = {
  inputs: Inputs;
  onChange: (key: keyof Inputs, value: number) => void;
  onReset: () => void;
};

const GROUPS: { key: 'property' | 'financing' | 'income' | 'expenses' | 'projection'; title: string }[] = [
  { key: 'property',   title: 'Property' },
  { key: 'financing',  title: 'Financing' },
  { key: 'income',     title: 'Income' },
  { key: 'expenses',   title: 'Operating expenses' },
  { key: 'projection', title: 'Projection assumptions' },
];

export default function InputCard({ inputs, onChange, onReset }: Props) {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-bold text-slate-900 dark:text-slate-100">Investment inputs</h2>
        <button
          onClick={onReset}
          className="text-xs font-semibold text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 transition"
        >
          Reset defaults
        </button>
      </div>

      <div className="space-y-7">
        {GROUPS.map(group => {
          const fields = (Object.keys(FIELD_CONSTRAINTS) as (keyof Inputs)[])
            .filter(k => FIELD_CONSTRAINTS[k].group === group.key);
          return (
            <section key={group.key}>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                {group.title}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {fields.map(field => {
                  const c = FIELD_CONSTRAINTS[field];
                  return (
                    <NumberInput
                      key={field}
                      label={c.label}
                      value={inputs[field]}
                      onChange={v => onChange(field, v)}
                      min={c.min}
                      max={c.max}
                      step={c.step}
                      suffix={c.suffix}
                    />
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
