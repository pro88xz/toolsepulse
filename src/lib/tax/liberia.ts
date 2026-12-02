import { applyBands, round2, type Band, type BandResult } from "./bands.ts";

/**
 * Liberia personal income tax for resident individuals (Revenue Code of Liberia).
 * Annual bands in Liberian dollars: first L$70,000 at 0%, next L$130,000 at 5%,
 * next L$600,000 at 15%, above L$800,000 at 25%.
 * Salaries paid in US dollars are converted to LRD at the rate the user enters.
 *
 * NASSCORP: the employee rate is an input (4% is the most widely published figure). It is shown as a
 * deduction from pay but is not deducted before tax, because we could not confirm that it is.
 */

export const LR_BANDS: readonly Band[] = [
  { width: 70_000, rate: 0 },
  { width: 130_000, rate: 0.05 },
  { width: 600_000, rate: 0.15 },
  { width: Infinity, rate: 0.25 },
];

export const LR_NASSCORP_EMPLOYEE_DEFAULT = 0.04;

export type LiberiaCurrency = "LRD" | "USD";

export interface LiberiaInput {
  grossMonthly: number;
  currency: LiberiaCurrency;
  /** Liberian dollars per US dollar. Only used when currency is USD. */
  lrdPerUsd: number;
  /** Employee NASSCORP rate, e.g. 0.04. */
  nasscorpRate: number;
}

export interface LiberiaResult {
  /** All figures below are in the input currency, per month, unless named LRD. */
  grossMonthly: number;
  taxableAnnualLrd: number;
  bands: BandResult;
  taxMonthly: number;
  nasscorpMonthly: number;
  netMonthly: number;
  effectiveRate: number;
}

const n = (v: number) => (Number.isFinite(v) && v > 0 ? v : 0);

export function liberiaIncomeTax(input: LiberiaInput): LiberiaResult {
  const gross = n(input.grossMonthly);
  const fx = input.currency === "USD" ? n(input.lrdPerUsd) : 1;
  const taxableAnnualLrd = round2(gross * 12 * fx);
  const bands = applyBands(taxableAnnualLrd, LR_BANDS);
  const taxMonthly = fx > 0 ? round2(bands.tax / 12 / fx) : 0;
  const nasscorpMonthly = round2(gross * Math.min(Math.max(input.nasscorpRate, 0), 1));
  return {
    grossMonthly: gross,
    taxableAnnualLrd,
    bands,
    taxMonthly,
    nasscorpMonthly,
    netMonthly: round2(gross - taxMonthly - nasscorpMonthly),
    effectiveRate: gross > 0 ? taxMonthly / gross : 0,
  };
}
