# Real Estate Investment Calculator

Estimate cash flow, yield, ROI, IRR and long-term equity for a rental property. All calculations run in the browser; no backend, no data leaves the device.

> 🔗 **Live:** <https://real-estate-calculator-nine.vercel.app>

## What it computes

| Metric | What it means |
|---|---|
| **Monthly cash flow** | After mortgage, operating expenses and vacancy |
| **Cash-on-cash return** | Annual cash flow / initial cash invested |
| **Cap rate** | NOI / property value (no financing) |
| **Gross / net yield** | Rental yield vs purchase price |
| **LTV** | Loan-to-value ratio |
| **Initial cash needed** | Down payment + closing costs |
| **Projected equity** | Property value − loan balance at year N |
| **IRR (holding period)** | Internal rate of return assuming sale at end |
| **Total ROI at sale** | Cumulative cash flows + equity − initial outlay |
| **Total interest paid** | Sum of interest over the holding period |

Plus a full year-by-year projection table: property value, rent, expenses, mortgage, cash flow, loan balance and equity.

## Methodology

- **Mortgage payment**: standard amortization formula, with explicit zero-rate fallback.
- **Amortization**: month-by-month loop. Year-end balances are exact, not approximated.
- **Cash flow**: effective rent (after vacancy) minus operating expenses minus mortgage.
- **Projection**: property value compounds at `appreciationRateAnnual`; rent and operating expenses compound at `rentGrowthAnnual` (as a simple inflation proxy for OPEX).
- **IRR**: computed via bisection on NPV. Year 0 is the initial cash outflow; years 1..N are annual cash flows; year N also includes the equity recovery (sale at exit).

## Stack

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS 4, mobile-first, with automatic dark mode via `prefers-color-scheme`
- **Formatting:** `Intl.NumberFormat` for currency and percentages
- **No backend, no API calls, no external data.**

## Architecture

```
app/
├── lib/
│   ├── calculations.ts   # All financial logic (pure functions)
│   ├── formatters.ts     # Intl.NumberFormat helpers
│   └── defaults.ts       # Default inputs + per-field validation constraints
├── components/
│   ├── CalculatorPage.tsx
│   ├── InputCard.tsx
│   ├── NumberInput.tsx
│   ├── ResultCard.tsx
│   ├── ProjectionTable.tsx
│   └── ScenarioBadge.tsx
├── page.tsx
├── layout.tsx
└── globals.css
```

## Local development

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## License

MIT.

---

Built by [Jose Heusser](https://github.com/JoseHeusser) using Claude Code + Cursor.
