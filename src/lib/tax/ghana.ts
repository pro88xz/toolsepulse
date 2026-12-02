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
