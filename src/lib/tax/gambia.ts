import { applyBands, round2, type Band, type BandResult } from "./bands.ts";

/**
 * The Gambia: employment income tax (PAYE) for resident employees.
 *
 * Annual bands from the GRA's Employment Income Tax (PAYE) brochure, with the D36,000 tax-free amount confirmed by the
 * GRA's domestic tax FAQ and the 2025 budget: first D36,000 at 0%, then four bands of D10,000 at 5%, 10%, 15% and 20%,
 * and 25% above D76,000. No deductions are allowed: tax is charged on total employment income.
 * Pension/social security contributions are therefore taken from pay after tax; the rate is an input.
 */

export const GM_BANDS: readonly Band[] = [
  { width: 36_000, rate: 0 },
  { width: 10_000, rate: 0.05 },
  { width: 10_000, rate: 0.1 },
  { width: 10_000, rate: 0.15 },
  { width: 10_000, rate: 0.2 },
  { width: Infinity, rate: 0.25 },
];

export interface GambiaInput {
  grossMonthly: number;
  /** Share of gross deducted for pension/social security (e.g. 0.05). Not deductible for tax. */
  pensionRate?: number;
}

export interface GambiaResult {
  grossMonthly: number;
  annualIncome: number;
  bands: BandResult;
  payeMonthly: number;
  pensionMonthly: number;
  netMonthly: number;
  effectiveRate: number;
}

const n = (v: number | undefined) => (v && Number.isFinite(v) && v > 0 ? v : 0);

export function gambiaPaye(input: GambiaInput): GambiaResult {
  const gross = round2(n(input.grossMonthly));
  const annualIncome = round2(gross * 12);
  const bands = applyBands(annualIncome, GM_BANDS);
  const payeMonthly = round2(bands.tax / 12);
  const pensionMonthly = round2(gross * Math.min(n(input.pensionRate), 1));
  return {
    grossMonthly: gross,
    annualIncome,
    bands,
    payeMonthly,
    pensionMonthly,
    netMonthly: round2(gross - payeMonthly - pensionMonthly),
    effectiveRate: gross > 0 ? payeMonthly / gross : 0,
  };
}

export const gambiaSimple = (grossMonthly: number) => gambiaPaye({ grossMonthly });
