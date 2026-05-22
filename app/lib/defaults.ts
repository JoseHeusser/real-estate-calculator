import { Inputs } from './calculations';

export const DEFAULT_INPUTS: Inputs = {
  purchasePrice: 250_000,
  downPaymentPercent: 20,
  interestRateAnnual: 4.5,
  loanTermYears: 30,
  monthlyRent: 1_400,
  monthlyHOA: 100,
  monthlyMaintenance: 150,
  propertyTaxAnnual: 1_800,
  insuranceAnnual: 600,
  vacancyRate: 5,
  closingCostsPercent: 5,
  appreciationRateAnnual: 3,
  rentGrowthAnnual: 2,
  holdingPeriodYears: 10,
};

// Validation constraints per field, used by NumberInput.
export const FIELD_CONSTRAINTS: Record<keyof Inputs, { min: number; max?: number; step?: number; suffix?: string; label: string; group: 'property' | 'financing' | 'income' | 'expenses' | 'projection' }> = {
  purchasePrice:          { min: 0,    step: 1000,   suffix: '$',  label: 'Purchase price',          group: 'property' },
  closingCostsPercent:    { min: 0, max: 30, step: 0.5, suffix: '%', label: 'Closing costs',         group: 'property' },
  downPaymentPercent:     { min: 0, max: 100, step: 0.5, suffix: '%', label: 'Down payment',         group: 'financing' },
  interestRateAnnual:     { min: 0, max: 30, step: 0.125, suffix: '%', label: 'Interest rate (APR)', group: 'financing' },
  loanTermYears:          { min: 1, max: 40, step: 1, suffix: 'yr', label: 'Loan term',              group: 'financing' },
  monthlyRent:            { min: 0, step: 50, suffix: '$',  label: 'Monthly rent',                   group: 'income' },
  vacancyRate:            { min: 0, max: 100, step: 0.5, suffix: '%', label: 'Vacancy rate',         group: 'income' },
  monthlyHOA:             { min: 0, step: 10, suffix: '$', label: 'Monthly HOA / fees',              group: 'expenses' },
  monthlyMaintenance:     { min: 0, step: 10, suffix: '$', label: 'Monthly maintenance',             group: 'expenses' },
  propertyTaxAnnual:      { min: 0, step: 100, suffix: '$', label: 'Annual property tax',            group: 'expenses' },
  insuranceAnnual:        { min: 0, step: 50, suffix: '$', label: 'Annual insurance',                group: 'expenses' },
  holdingPeriodYears:     { min: 1, max: 40, step: 1, suffix: 'yr', label: 'Holding period',         group: 'projection' },
  appreciationRateAnnual: { min: 0, max: 20, step: 0.1, suffix: '%', label: 'Property appreciation', group: 'projection' },
  rentGrowthAnnual:       { min: 0, max: 20, step: 0.1, suffix: '%', label: 'Rent growth',           group: 'projection' },
};
