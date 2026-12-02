import { applyBands, round2, type Band, type BandResult } from "./bands.ts";

/**
 * Ghana PAYE for resident employees, computed monthly.
 *
 * From 1 September 2026: Income Tax (Amendment) Act, 2026 (Act 1178).
 * 1 January – 31 August 2026: the schedule in force before Act 1178.
 * Employee SSNIT (5.5% of basic salary) is deducted before PAYE.
 */

export type GhanaSchedule = "sep-2026" | "jan-2026";

/** Act 1178 — monthly bands, from 1 September 2026. */
export const GH_BANDS_SEP_2026: readonly Band[] = [
  { width: 588, rate: 0 },
  { width: 80, rate: 0.05 },
  { width: 100, rate: 0.1 },
  { width: 2_900, rate: 0.175 },
  { width: 16_000, rate: 0.25 },
  { width: 30_332, rate: 0.3 },
  { width: Infinity, rate: 0.35 },
];

/** Monthly bands used 1 January – 31 August 2026. */
export const GH_BANDS_JAN_2026: readonly Band[] = [
  { width: 490, rate: 0 },
  { width: 110, rate: 0.05 },
  { width: 130, rate: 0.1 },
  { width: 3_166.67, rate: 0.175 },
  { width: 16_000, rate: 0.25 },
  { width: 30_520, rate: 0.3 },
  { width: Infinity, rate: 0.35 },
];

export const GH_SCHEDULES: Record<GhanaSchedule, { label: string; short: string; bands: readonly Band[] }> = {
  "sep-2026": { label: "From 1 September 2026 (Act 1178)", short: "Sept 2026 rates", bands: GH_BANDS_SEP_2026 },
  "jan-2026": { label: "1 January – 31 August 2026", short: "Jan–Aug 2026 rates", bands: GH_BANDS_JAN_2026 },
};

export const GH_SSNIT_EMPLOYEE_RATE = 0.055;
export const GH_SSNIT_EMPLOYER_RATE = 0.13;

export interface GhanaInput {
  /** Monthly basic salary. SSNIT is charged on this. */
  basicMonthly: number;
  /** Monthly taxable cash allowances (transport, housing, etc.). */
  allowancesMonthly?: number;
  /** Whether the employee pays 5.5% SSNIT. */
  ssnit: boolean;
  schedule: GhanaSchedule;
}

export interface GhanaResult {
  grossMonthly: number;
  ssnitEmployee: number;
  ssnitEmployer: number;
  chargeableMonthly: number;
  bands: BandResult;
  payeMonthly: number;
  netMonthly: number;
  effectiveRate: number;
}

function n(v: number | undefined): number {
  return v && Number.isFinite(v) && v > 0 ? v : 0;
}

export function ghanaPaye(input: GhanaInput): GhanaResult {
  const basic = n(input.basicMonthly);
  const allowances = n(input.allowancesMonthly);
  const gross = round2(basic + allowances);
  const ssnitEmployee = input.ssnit ? round2(basic * GH_SSNIT_EMPLOYEE_RATE) : 0;
  const ssnitEmployer = input.ssnit ? round2(basic * GH_SSNIT_EMPLOYER_RATE) : 0;
  const chargeableMonthly = round2(Math.max(0, gross - ssnitEmployee));
  const bands = applyBands(chargeableMonthly, GH_SCHEDULES[input.schedule].bands);
  const payeMonthly = bands.tax;
  return {
    grossMonthly: gross,
    ssnitEmployee,
    ssnitEmployer,
    chargeableMonthly,
    bands,
    payeMonthly,
    netMonthly: round2(gross - ssnitEmployee - payeMonthly),
    effectiveRate: gross > 0 ? payeMonthly / gross : 0,
  };
}

/** Simple default used by salary pages: the whole gross is basic salary, SSNIT applies. */
export function ghanaSimple(grossMonthly: number) {
  const base = { basicMonthly: grossMonthly, ssnit: true } as const;
  return {
    now: ghanaPaye({ ...base, schedule: "sep-2026" }),
    before: ghanaPaye({ ...base, schedule: "jan-2026" }),
  };
}

/* ——— SSNIT tiers (National Pensions Act 2008, Act 766) ——— */

/**
 * 18.5% of basic salary in total: employee 5.5% + employer 13%.
 * 13.5% goes to SSNIT (Tier 1), of which 2.5% is passed to the National Health Insurance Scheme;
 * 5% goes to the employee's privately managed Tier 2 account.
 */
export function ghanaSsnit(basicMonthly: number) {
  const basic = n(basicMonthly);
  return {
    basic,
    employee: round2(basic * 0.055),
    employer: round2(basic * 0.13),
    total: round2(basic * 0.185),
    tier1: round2(basic * 0.135),
    tier1Nhis: round2(basic * 0.025),
    tier1Pension: round2(basic * 0.11),
    tier2: round2(basic * 0.05),
  };
}

/* ——— Bonus ——— */

/** A bonus up to 15% of annual basic salary (year to date) is taxed at a final 5%; the excess is taxed as normal pay. */
export const GH_BONUS_CONCESSION_SHARE = 0.15;
export const GH_BONUS_RATE = 0.05;

export interface GhanaBonusInput {
  basicMonthly: number;
  allowancesMonthly?: number;
  ssnit: boolean;
  schedule: GhanaSchedule;
  bonus: number;
  /** Bonuses already paid earlier in the same year (they use up the 15% concession first). */
  bonusPaidEarlierThisYear?: number;
}

export function ghanaBonusTax(input: GhanaBonusInput) {
  const bonus = n(input.bonus);
  const limit = round2(n(input.basicMonthly) * 12 * GH_BONUS_CONCESSION_SHARE);
  const remaining = Math.max(0, limit - n(input.bonusPaidEarlierThisYear));
  const atConcession = round2(Math.min(bonus, remaining));
  const excess = round2(bonus - atConcession);
  const finalTax = round2(atConcession * GH_BONUS_RATE);

  const base = { basicMonthly: input.basicMonthly, ssnit: input.ssnit, schedule: input.schedule };
  const without = ghanaPaye({ ...base, allowancesMonthly: input.allowancesMonthly });
  const withExcess = ghanaPaye({ ...base, allowancesMonthly: n(input.allowancesMonthly) + excess });
  const excessTax = round2(withExcess.payeMonthly - without.payeMonthly);
  const totalTax = round2(finalTax + excessTax);
  return { bonus, limit, atConcession, excess, finalTax, excessTax, totalTax, netBonus: round2(bonus - totalTax) };
}

/* ——— Overtime ——— */

/**
 * Qualifying junior employees: overtime up to 50% of monthly basic salary is taxed at a final 5%,
 * and the excess at 10%. The concession applies to employees whose annual employment income does not
 * exceed GH₵18,000. Anyone else has overtime taxed as normal pay.
 */
export const GH_OVERTIME_INCOME_CAP = 18_000;

export interface GhanaOvertimeInput {
  basicMonthly: number;
  allowancesMonthly?: number;
  ssnit: boolean;
  schedule: GhanaSchedule;
  overtime: number;
  /** The employee is junior staff on the employer's grading. */
  juniorStaff: boolean;
}

export function ghanaOvertimeTax(input: GhanaOvertimeInput) {
  const overtime = n(input.overtime);
  const basic = n(input.basicMonthly);
  const annualIncome = (basic + n(input.allowancesMonthly)) * 12;
  const qualifies = input.juniorStaff && annualIncome <= GH_OVERTIME_INCOME_CAP;
  const base = { basicMonthly: input.basicMonthly, ssnit: input.ssnit, schedule: input.schedule };

  if (qualifies) {
    const lowPart = round2(Math.min(overtime, basic * 0.5));
    const highPart = round2(overtime - lowPart);
    const tax = round2(lowPart * 0.05 + highPart * 0.1);
    return { overtime, qualifies, annualIncome, lowPart, highPart, tax, netOvertime: round2(overtime - tax) };
  }
  const without = ghanaPaye({ ...base, allowancesMonthly: input.allowancesMonthly });
  const withOt = ghanaPaye({ ...base, allowancesMonthly: n(input.allowancesMonthly) + overtime });
  const tax = round2(withOt.payeMonthly - without.payeMonthly);
  return { overtime, qualifies, annualIncome, lowPart: 0, highPart: 0, tax, netOvertime: round2(overtime - tax) };
}

/** Take-home for a monthly basic salary (simple case: all basic, SSNIT applies, Sept 2026 rates). */
export function ghanaNetMonthly(basicMonthly: number, ssnit = true): number {
  return ghanaPaye({ basicMonthly, ssnit, schedule: "sep-2026" }).netMonthly;
}
