'use client';

import { useMemo, useState } from 'react';
import { calculate, Inputs } from '@/app/lib/calculations';
import { DEFAULT_INPUTS } from '@/app/lib/defaults';
import { fmtCurrency, fmtPercent, Currency, CURRENCY_LABEL } from '@/app/lib/formatters';
import InputCard from './InputCard';
import ResultCard from './ResultCard';
import ProjectionTable from './ProjectionTable';
import ScenarioBadge from './ScenarioBadge';

const CURRENCIES: Currency[] = ['USD', 'EUR', 'GBP', 'CHF', 'CAD', 'AUD', 'JPY', 'CLP'];

export default function CalculatorPage() {
  const [inputs, setInputs] = useState<Inputs>(DEFAULT_INPUTS);
  const [currency, setCurrency] = useState<Currency>('USD');

  const r = useMemo(() => calculate(inputs), [inputs]);

  const update = (key: keyof Inputs, value: number) =>
    setInputs(prev => ({ ...prev, [key]: value }));

  const reset = () => setInputs(DEFAULT_INPUTS);

  const cashFlowTone: 'positive' | 'negative' | 'neutral' =
    r.monthlyCashFlow > 50 ? 'positive' : r.monthlyCashFlow < -50 ? 'negative' : 'neutral';
  const cocTone: 'positive' | 'negative' | 'neutral' =
    r.cashOnCashReturn >= 8 ? 'positive' : r.cashOnCashReturn < 4 ? 'negative' : 'neutral';

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">

        <header className="mb-8 md:mb-10 flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
              Real Estate Investment Calculator
            </h1>
            <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 mt-2 max-w-2xl">
              Estimate cash flow, yield, ROI and long-term equity for a rental
              property. All calculations run in your browser — no backend, no
              data leaves your device.
            </p>
          </div>

          <div className="flex-shrink-0">
            <label className="block">
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Display currency
              </span>
              <select
                value={currency}
                onChange={e => setCurrency(e.target.value as Currency)}
                className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm font-semibold text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-100 dark:focus:ring-indigo-900 focus:border-indigo-500"
              >
                {CURRENCIES.map(c => (
                  <option key={c} value={c}>{CURRENCY_LABEL[c]}</option>
                ))}
              </select>
            </label>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          <div className="lg:col-span-2">
            <InputCard inputs={inputs} onChange={update} onReset={reset} />
          </div>

          <div className="lg:col-span-1">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-6 sticky top-6">
              <h2 className="font-bold text-slate-900 dark:text-slate-100 mb-4">Results summary</h2>

              <div className="space-y-3">
                <ResultCard
                  label="Monthly cash flow"
                  value={fmtCurrency(r.monthlyCashFlow, currency, { precise: true })}
                  sub={`${fmtCurrency(r.annualCashFlow, currency)} / year`}
                  tone={cashFlowTone}
                  badge={
                    cashFlowTone === 'positive' ? <ScenarioBadge label="Cash positive" tone="good" /> :
                    cashFlowTone === 'negative' ? <ScenarioBadge label="Cash negative" tone="bad" /> :
                    <ScenarioBadge label="Break-even" tone="warn" />
                  }
                />

                <div className="grid grid-cols-2 gap-3">
                  <ResultCard label="Cash-on-cash" value={fmtPercent(r.cashOnCashReturn)} tone={cocTone} />
                  <ResultCard label="Cap rate" value={fmtPercent(r.capRate)} tone="highlight" />
                  <ResultCard label="Gross yield" value={fmtPercent(r.grossYield)} tone="neutral" />
                  <ResultCard label="Net yield" value={fmtPercent(r.netYield)} tone="neutral" />
                  <ResultCard label="LTV" value={fmtPercent(r.ltv)} tone="neutral" />
                  <ResultCard
                    label="Initial cash"
                    value={fmtCurrency(r.initialCashInvested, currency)}
                    sub={`${fmtCurrency(r.downPayment, currency)} down + ${fmtCurrency(r.closingCosts, currency)} closing`}
                    tone="neutral"
                  />
                </div>

                <ResultCard
                  label={`Projected equity at year ${inputs.holdingPeriodYears}`}
                  value={fmtCurrency(r.projectedEquity, currency)}
                  sub={`Property ${fmtCurrency(r.futureValue, currency)} − loan ${fmtCurrency(r.remainingLoanBalance, currency)}`}
                  tone="highlight"
                />

                <div className="grid grid-cols-2 gap-3">
                  <ResultCard label="IRR (holding period)" value={fmtPercent(r.irr)} tone="highlight" />
                  <ResultCard label="Total ROI at sale" value={fmtPercent(r.totalReturnPercent)} tone="highlight" />
                </div>

                <ResultCard
                  label="Total interest paid"
                  value={fmtCurrency(r.totalInterestPaid, currency)}
                  sub={`Over ${inputs.holdingPeriodYears}-year holding`}
                  tone="neutral"
                />

                <div className="text-xs text-slate-500 dark:text-slate-400 pt-3 border-t border-slate-200 dark:border-slate-800 leading-relaxed">
                  Monthly mortgage: <span className="font-semibold text-slate-700 dark:text-slate-300 tabular-nums">{fmtCurrency(r.mortgagePayment, currency, { precise: true })}</span><br />
                  Operating expenses / mo: <span className="font-semibold text-slate-700 dark:text-slate-300 tabular-nums">{fmtCurrency(r.monthlyExpenses, currency, { precise: true })}</span><br />
                  Effective rent / mo: <span className="font-semibold text-slate-700 dark:text-slate-300 tabular-nums">{fmtCurrency(r.effectiveMonthlyRent, currency, { precise: true })}</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        <div className="mt-8">
          <ProjectionTable projection={r.projection} currency={currency} />
        </div>

        <footer className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <p>
            All calculations client-side. Operating expenses are grown at the rent-growth rate as a
            simple inflation proxy. IRR assumes sale at end of holding period.
          </p>
          <div className="flex gap-4">
            <a href="https://github.com/JoseHeusser/real-estate-calculator" target="_blank" rel="noopener" className="hover:text-slate-900 dark:hover:text-slate-100">GitHub</a>
            <a href="https://joseheusser.vercel.app" target="_blank" rel="noopener" className="hover:text-slate-900 dark:hover:text-slate-100">Portfolio</a>
          </div>
        </footer>

      </div>
    </div>
  );
}
