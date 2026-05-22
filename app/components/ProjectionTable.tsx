'use client';

import { YearProjection } from '@/app/lib/calculations';
import { fmtCurrency, Currency } from '@/app/lib/formatters';

type Props = { projection: YearProjection[]; currency: Currency };

export default function ProjectionTable({ projection, currency }: Props) {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800">
        <h2 className="font-bold text-slate-900 dark:text-slate-100">Yearly projection</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Property value, rent, expenses, mortgage, cash flow and equity for every year of the holding period.
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 dark:bg-slate-950 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <tr>
              <th className="text-left px-4 py-3">Year</th>
              <th className="text-right px-4 py-3">Property value</th>
              <th className="text-right px-4 py-3">Rent (net)</th>
              <th className="text-right px-4 py-3">Expenses</th>
              <th className="text-right px-4 py-3">Mortgage</th>
              <th className="text-right px-4 py-3">Cash flow</th>
              <th className="text-right px-4 py-3">Loan balance</th>
              <th className="text-right px-4 py-3">Equity</th>
            </tr>
          </thead>
          <tbody>
            {projection.map((row, i) => (
              <tr key={row.year} className={i % 2 ? 'bg-slate-50/50 dark:bg-slate-950/30' : 'bg-white dark:bg-slate-900'}>
                <td className="px-4 py-2.5 font-mono text-slate-500 dark:text-slate-400">{row.year}</td>
                <td className="px-4 py-2.5 text-right tabular-nums text-slate-900 dark:text-slate-100">{fmtCurrency(row.propertyValue, currency)}</td>
                <td className="px-4 py-2.5 text-right tabular-nums text-slate-700 dark:text-slate-300">{fmtCurrency(row.annualRent, currency)}</td>
                <td className="px-4 py-2.5 text-right tabular-nums text-slate-700 dark:text-slate-300">{fmtCurrency(row.annualExpenses, currency)}</td>
                <td className="px-4 py-2.5 text-right tabular-nums text-slate-700 dark:text-slate-300">{fmtCurrency(row.annualMortgagePayments, currency)}</td>
                <td className={`px-4 py-2.5 text-right tabular-nums font-semibold ${
                  row.annualCashFlow >= 0 ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'
                }`}>{fmtCurrency(row.annualCashFlow, currency)}</td>
                <td className="px-4 py-2.5 text-right tabular-nums text-slate-500 dark:text-slate-400">{fmtCurrency(row.loanBalance, currency)}</td>
                <td className="px-4 py-2.5 text-right tabular-nums font-semibold text-indigo-700 dark:text-indigo-400">{fmtCurrency(row.equity, currency)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
