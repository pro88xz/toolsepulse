import { applyBands, round2, type Band, type BandResult } from "./bands.ts";

/**
 * Kenya PAYE for resident employees, computed monthly in Kenyan shillings.
 *
 * Bands (Income Tax Act, effective 1 July 2023, unchanged by the Finance Acts 2025 and 2026): KRA's monthly table
 * 24,000 / 32,333 / 500,000 / 800,000 at 10%, 25%, 30%, 32.5%, 35%. Personal relief KES 2,400 a month.
 *
 * Deductions before PAYE (Tax Laws (Amendment) Act 2024): NSSF, SHIF and the Affordable Housing Levy.
 * NSSF from 1 February 2026: 6% of pay up to the lower limit (KES 9,000) as Tier I, plus 6% of pay between the lower
 * and upper limit (KES 108,000) as Tier II — at most KES 6,480 a month. SHIF: 2.75% of gross, at least KES 300.
 * Housing levy: 1.5% of gross. Employers match NSSF and the housing levy.
 */

export const KE_BANDS: readonly Band[] = [
  { width: 24_000, rate: 0.1 },
  { width: 8_333, rate: 0.25 },
  { width: 467_667, rate: 0.3 },
  { width: 300_000, rate: 0.325 },
  { width: Infinity, rate: 0.35 },
];

export const KE_PERSONAL_RELIEF = 2_400;
export const KE_NSSF_RATE = 0.06;
export const KE_NSSF_LEL = 9_000;
export const KE_NSSF_UEL = 108_000;
export const KE_SHIF_RATE = 0.0275;
export const KE_SHIF_MIN = 300;
export const KE_HOUSING_LEVY_RATE = 0.015;

export interface KenyaInput {
  grossMonthly: number;
  /** Whether NSSF applies (it does for almost all employees). */
  nssf?: boolean;
}

export interface KenyaResult {
  grossMonthly: number;
  nssfTier1: number;
  nssfTier2: number;
  nssf: number;
  shif: number;
  housingLevy: number;
  taxableMonthly: number;
  bands: BandResult;
  taxBeforeRelief: number;
  relief: number;
  payeMonthly: number;
  netMonthly: number;
  /** Employer cost on top of gross: matching NSSF and housing levy. */
  employerNssf: number;
  employerHousingLevy: number;
  effectiveRate: number;
}

const n = (v: number | undefined) => (v && Number.isFinite(v) && v > 0 ? v : 0);

export function kenyaNssf(grossMonthly: number) {
  const gross = n(grossMonthly);
  const tier1 = round2(Math.min(gross, KE_NSSF_LEL) * KE_NSSF_RATE);
  const tier2 = round2(Math.max(0, Math.min(gross, KE_NSSF_UEL) - KE_NSSF_LEL) * KE_NSSF_RATE);
  return { tier1, tier2, total: round2(tier1 + tier2) };
}

export function kenyaPaye(input: KenyaInput): KenyaResult {
  const gross = round2(n(input.grossMonthly));
  const useNssf = input.nssf !== false;
  const nssf = useNssf ? kenyaNssf(gross) : { tier1: 0, tier2: 0, total: 0 };
  const shif = gross > 0 ? round2(Math.max(gross * KE_SHIF_RATE, KE_SHIF_MIN)) : 0;
  const housingLevy = round2(gross * KE_HOUSING_LEVY_RATE);
  const taxableMonthly = round2(Math.max(0, gross - nssf.total - shif - housingLevy));
  const bands = applyBands(taxableMonthly, KE_BANDS);
  const relief = Math.min(KE_PERSONAL_RELIEF, bands.tax);
  const payeMonthly = round2(bands.tax - relief);
  return {
    grossMonthly: gross,
    nssfTier1: nssf.tier1,
    nssfTier2: nssf.tier2,
    nssf: nssf.total,
    shif,
    housingLevy,
    taxableMonthly,
    bands,
    taxBeforeRelief: bands.tax,
    relief: round2(relief),
    payeMonthly,
    netMonthly: round2(gross - nssf.total - shif - housingLevy - payeMonthly),
    employerNssf: nssf.total,
    employerHousingLevy: housingLevy,
    effectiveRate: gross > 0 ? payeMonthly / gross : 0,
  };
}

export const kenyaSimple = (grossMonthly: number) => kenyaPaye({ grossMonthly });
