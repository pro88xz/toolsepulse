import { applyBands, round2, type Band, type BandResult } from "./bands.ts";

/**
 * Sierra Leone PAYE for resident employees, computed monthly in new leones (NLe).
 *
 * Bands: Income Tax Act 2000 as amended, as published in the NRA Tax and Non-Tax Revenue Guide
 * (October 2022) in old leones (Le 600,000 steps), redenominated 1,000 : 1 in 2022 → NLe 600 steps.
 * The Finance Act 2025 did not change them.
 * NASSIT: employee 5% and employer 10% of basic salary; the employee share is deducted before PAYE.
 * Allowances: the first NLe 600 a month of consolidated allowances is not taxable.
 */

export const SL_BANDS: readonly Band[] = [
  { width: 600, rate: 0 },
  { width: 600, rate: 0.15 },
  { width: 600, rate: 0.2 },
  { width: 600, rate: 0.25 },
  { width: Infinity, rate: 0.3 },
];

export const SL_ALLOWANCE_THRESHOLD = 600;
export const SL_NASSIT_EMPLOYEE_RATE = 0.05;
export const SL_NASSIT_EMPLOYER_RATE = 0.1;

export interface SierraLeoneInput {
  /** Monthly basic salary. NASSIT is charged on this. */
  basicMonthly: number;
  /** Monthly cash allowances (transport, housing, cost of living, etc.). */
  allowancesMonthly?: number;
  /** Other taxable pay this month that gets no allowance threshold (bonus, overtime, tips). */
  otherTaxableMonthly?: number;
  nassit: boolean;
  /** Non-taxable allowance threshold. Defaults to NLe 600; overridable for testing older examples. */
  allowanceThreshold?: number;
}

export interface SierraLeoneResult {
  grossMonthly: number;
  nassitEmployee: number;
  nassitEmployer: number;
  taxFreeAllowances: number;
  chargeableMonthly: number;
  bands: BandResult;
  payeMonthly: number;
  netMonthly: number;
  effectiveRate: number;
}

const n = (v: number | undefined) => (v && Number.isFinite(v) && v > 0 ? v : 0);

export function sierraLeonePaye(input: SierraLeoneInput): SierraLeoneResult {
  const basic = n(input.basicMonthly);
  const allowances = n(input.allowancesMonthly);
  const other = n(input.otherTaxableMonthly);
  const threshold = input.allowanceThreshold ?? SL_ALLOWANCE_THRESHOLD;

  const nassitEmployee = input.nassit ? round2(basic * SL_NASSIT_EMPLOYEE_RATE) : 0;
  const nassitEmployer = input.nassit ? round2(basic * SL_NASSIT_EMPLOYER_RATE) : 0;
  const taxFreeAllowances = Math.min(allowances, threshold);
  const chargeableMonthly = round2(basic - nassitEmployee + (allowances - taxFreeAllowances) + other);
  const bands = applyBands(chargeableMonthly, SL_BANDS);
  const gross = round2(basic + allowances + other);

  return {
    grossMonthly: gross,
    nassitEmployee,
    nassitEmployer,
    taxFreeAllowances: round2(taxFreeAllowances),
    chargeableMonthly,
    bands,
    payeMonthly: bands.tax,
    netMonthly: round2(gross - nassitEmployee - bands.tax),
    effectiveRate: gross > 0 ? bands.tax / gross : 0,
  };
}

/** Salary pages: the whole amount is basic salary, NASSIT applies. */
export function sierraLeoneSimple(basicMonthly: number) {
  return sierraLeonePaye({ basicMonthly, nassit: true });
}
