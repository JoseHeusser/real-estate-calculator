// Pure calculation functions for the real estate investment calculator.
// All financial logic lives here so the React components stay UI-only.

export type Inputs = {
  purchasePrice: number;
  downPaymentPercent: number;
  interestRateAnnual: number;       // %
  loanTermYears: number;
  monthlyRent: number;
  monthlyHOA: number;
  monthlyMaintenance: number;
  propertyTaxAnnual: number;
  insuranceAnnual: number;
  vacancyRate: number;              // %
  closingCostsPercent: number;      // %
  appreciationRateAnnual: number;   // %
  rentGrowthAnnual: number;         // %
  holdingPeriodYears: number;
};

export type YearProjection = {
  year: number;
  propertyValue: number;
  annualRent: number;
  annualExpenses: number;
  annualMortgagePayments: number;
  annualCashFlow: number;
  loanBalance: number;
  equity: number;
};

export type Calculations = {
  // Inputs derived
  downPayment: number;
  loanAmount: number;
  closingCosts: number;
  initialCashInvested: number;
  ltv: number;

  // Monthly
  mortgagePayment: number;
  monthlyPropertyTax: number;
  monthlyInsurance: number;
  effectiveMonthlyRent: number;
  monthlyExpenses: number;      // operating, excluding mortgage
  monthlyCashFlow: number;

  // Annual
  annualCashFlow: number;
  noi: number;                  // net operating income, year 1

  // Yields & ratios (year 1)
  grossYield: number;
  netYield: number;
  cashOnCashReturn: number;
  capRate: number;

  // Holding-period horizon
  futureValue: number;
  futureAnnualRent: number;     // last-year annual rent
  remainingLoanBalance: number; // at end of holding period
  projectedEquity: number;

  // Bonus extras
  totalInterestPaid: number;    // over holding period
  totalCashFlow: number;        // cumulative over holding period
  totalReturnAtSale: number;    // cumulative cash flow + equity at sale - initial cash
  totalReturnPercent: number;   // totalReturnAtSale / initialCashInvested * 100
  irr: number;                  // annualised %, computed from year-0 outflow + year-n inflows

  // Per-year breakdown
  projection: YearProjection[];
};

// Mortgage payment with explicit zero-rate fallback.
export function computeMortgagePayment(
  loanAmount: number,
  annualRatePercent: number,
  loanTermYears: number,
): number {
  if (loanAmount <= 0 || loanTermYears <= 0) return 0;
  const monthlyRate = annualRatePercent / 100 / 12;
  const n = loanTermYears * 12;
  if (monthlyRate === 0) return loanAmount / n;
  const pow = Math.pow(1 + monthlyRate, n);
  return (loanAmount * monthlyRate * pow) / (pow - 1);
}

// Run the amortization month by month so we can pull year-end balances
// and the exact interest paid in each year. Returns N+1 array (index = year).
export function amortizationByYear(
  loanAmount: number,
  annualRatePercent: number,
  loanTermYears: number,
  horizonYears: number,
): { balance: number; interest: number }[] {
  const monthlyRate = annualRatePercent / 100 / 12;
  const monthlyPayment = computeMortgagePayment(loanAmount, annualRatePercent, loanTermYears);
  let balance = loanAmount;
  const yearEnds: { balance: number; interest: number }[] = [{ balance, interest: 0 }];
  const totalMonths = Math.min(loanTermYears, horizonYears) * 12;

  let yearInterest = 0;
  for (let m = 1; m <= horizonYears * 12; m++) {
    if (m <= totalMonths && balance > 0) {
      const interest = balance * monthlyRate;
      let principal = monthlyPayment - interest;
      if (principal > balance) principal = balance;
      balance -= principal;
      yearInterest += interest;
    }
    if (m % 12 === 0) {
      yearEnds.push({ balance: Math.max(0, balance), interest: yearInterest });
      yearInterest = 0;
    }
  }
  return yearEnds;
}

// Internal Rate of Return via bisection on NPV.
// cashFlows[0] is the initial outflow (negative); cashFlows[k] is the
// total cash received in year k (positive). Returns annualised %, or NaN if
// no sign change.
export function computeIRR(cashFlows: number[]): number {
  const npv = (rate: number) =>
    cashFlows.reduce((sum, cf, i) => sum + cf / Math.pow(1 + rate, i), 0);

  const hasPositive = cashFlows.some(v => v > 0);
  const hasNegative = cashFlows.some(v => v < 0);
  if (!hasPositive || !hasNegative) return NaN;

  let low = -0.99;
  let high = 10;
  if (npv(low) * npv(high) > 0) return NaN;

  for (let i = 0; i < 200; i++) {
    const mid = (low + high) / 2;
    const v = npv(mid);
    if (Math.abs(v) < 1e-6) return mid * 100;
    if (npv(low) * v < 0) high = mid;
    else low = mid;
  }
  return ((low + high) / 2) * 100;
}

export function calculate(inputs: Inputs): Calculations {
  const {
    purchasePrice, downPaymentPercent, interestRateAnnual, loanTermYears,
    monthlyRent, monthlyHOA, monthlyMaintenance, propertyTaxAnnual, insuranceAnnual,
    vacancyRate, closingCostsPercent, appreciationRateAnnual, rentGrowthAnnual,
    holdingPeriodYears,
  } = inputs;

  const downPayment = (purchasePrice * downPaymentPercent) / 100;
  const loanAmount = purchasePrice - downPayment;
  const closingCosts = (purchasePrice * closingCostsPercent) / 100;
  const initialCashInvested = downPayment + closingCosts;
  const ltv = purchasePrice > 0 ? (loanAmount / purchasePrice) * 100 : 0;

  const mortgagePayment = computeMortgagePayment(loanAmount, interestRateAnnual, loanTermYears);

  const monthlyPropertyTax = propertyTaxAnnual / 12;
  const monthlyInsurance = insuranceAnnual / 12;
  const effectiveMonthlyRent = monthlyRent * (1 - vacancyRate / 100);
  const monthlyExpenses = monthlyHOA + monthlyMaintenance + monthlyPropertyTax + monthlyInsurance;
  const monthlyCashFlow = effectiveMonthlyRent - monthlyExpenses - mortgagePayment;
  const annualCashFlow = monthlyCashFlow * 12;

  const noi = effectiveMonthlyRent * 12 - monthlyExpenses * 12;
  const grossYield = purchasePrice > 0 ? ((monthlyRent * 12) / purchasePrice) * 100 : 0;
  const netYield = purchasePrice > 0 ? (noi / purchasePrice) * 100 : 0;
  const capRate = netYield; // same formula by definition here
  const cashOnCashReturn = initialCashInvested > 0 ? (annualCashFlow / initialCashInvested) * 100 : 0;

  const futureValue = purchasePrice * Math.pow(1 + appreciationRateAnnual / 100, holdingPeriodYears);
  const futureAnnualRent = monthlyRent * 12 * Math.pow(1 + rentGrowthAnnual / 100, holdingPeriodYears);

  // Per-year projection (with operating expenses growing at the rentGrowthAnnual
  // rate as a reasonable inflation proxy — explicitly noted as an extension
  // beyond the strict spec to avoid year-N cash-flow being unrealistic).
  const amort = amortizationByYear(loanAmount, interestRateAnnual, loanTermYears, holdingPeriodYears);

  const projection: YearProjection[] = [];
  let totalCashFlow = 0;
  let totalInterestPaid = 0;
  const cashFlowsForIRR: number[] = [-initialCashInvested];

  for (let year = 1; year <= holdingPeriodYears; year++) {
    const growthFactor = Math.pow(1 + rentGrowthAnnual / 100, year - 1);
    const appreciationFactor = Math.pow(1 + appreciationRateAnnual / 100, year);

    const propertyValue = purchasePrice * appreciationFactor;
    const annualRentEffective = effectiveMonthlyRent * 12 * growthFactor;
    const annualExpenses = monthlyExpenses * 12 * growthFactor;
    const annualMortgagePayments =
      year <= loanTermYears ? mortgagePayment * 12 : 0;
    const yearCashFlow = annualRentEffective - annualExpenses - annualMortgagePayments;
    const loanBalance = amort[year]?.balance ?? 0;
    const equity = propertyValue - loanBalance;

    totalCashFlow += yearCashFlow;
    totalInterestPaid += amort[year]?.interest ?? 0;

    // For IRR: each year is the operating cash flow; the final year ALSO
    // includes the equity recovery (assume sale at end of holding period).
    const isFinal = year === holdingPeriodYears;
    cashFlowsForIRR.push(yearCashFlow + (isFinal ? equity : 0));

    projection.push({
      year,
      propertyValue,
      annualRent: annualRentEffective,
      annualExpenses,
      annualMortgagePayments,
      annualCashFlow: yearCashFlow,
      loanBalance,
      equity,
    });
  }

  const remainingLoanBalance = amort[holdingPeriodYears]?.balance ?? 0;
  const projectedEquity = futureValue - remainingLoanBalance;

  const totalReturnAtSale = totalCashFlow + projectedEquity - initialCashInvested;
  const totalReturnPercent =
    initialCashInvested > 0 ? (totalReturnAtSale / initialCashInvested) * 100 : 0;
  const irr = computeIRR(cashFlowsForIRR);

  return {
    downPayment,
    loanAmount,
    closingCosts,
    initialCashInvested,
    ltv,
    mortgagePayment,
    monthlyPropertyTax,
    monthlyInsurance,
    effectiveMonthlyRent,
    monthlyExpenses,
    monthlyCashFlow,
    annualCashFlow,
    noi,
    grossYield,
    netYield,
    cashOnCashReturn,
    capRate,
    futureValue,
    futureAnnualRent,
    remainingLoanBalance,
    projectedEquity,
    totalInterestPaid,
    totalCashFlow,
    totalReturnAtSale,
    totalReturnPercent,
    irr,
    projection,
  };
}
