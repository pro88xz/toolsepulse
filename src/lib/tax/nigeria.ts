import { applyBands, round2, type Band, type BandResult } from "./bands.ts";

/**
 * Nigeria personal income tax on employment income.
 *
 * 2026 rules: Nigeria Tax Act 2025 (in force 1 January 2026), Fourth Schedule rates.
 * 2025 rules: Personal Income Tax Act (as amended to 2025), Sixth Schedule rates,
 * consolidated relief allowance and 1% minimum tax. Kept only for the "old vs new" comparison.
 */

/** Nigeria Tax Act 2025 — annual bands. */
export const NG_BANDS_2026: readonly Band[] = [
  { width: 800_000, rate: 0 },
  { width: 2_200_000, rate: 0.15 },
  { width: 9_000_000, rate: 0.18 },
  { width: 13_000_000, rate: 0.21 },
  { width: 25_000_000, rate: 0.23 },
  { width: Infinity, rate: 0.25 },
];

/** Personal Income Tax Act (to 31 December 2025) — annual bands. */
export const NG_BANDS_2025: readonly Band[] = [
  { width: 300_000, rate: 0.07 },
  { width: 300_000, rate: 0.11 },
  { width: 500_000, rate: 0.15 },
  { width: 500_000, rate: 0.19 },
  { width: 1_600_000, rate: 0.21 },
  { width: Infinity, rate: 0.24 },
];

/** National minimum wage, monthly (Minimum Wage (Amendment) Act 2024). */
export const NG_MINIMUM_WAGE_MONTHLY = 70_000;
export const NG_PENSION_RATE = 0.08;
export const NG_NHF_RATE = 0.025;
export const NG_RENT_RELIEF_RATE = 0.2;
export const NG_RENT_RELIEF_CAP = 500_000;
export const NG_VAT_RATE = 0.075;

export interface NigeriaInput {
  /** Total annual employment income (salary plus all cash allowances). */
  grossAnnual: number;
  /** Whether the employee contributes 8% to a pension (contributory pension scheme). */
  pension: boolean;
  /** Annual basic + housing + transport — the base for the 8% pension. Defaults to grossAnnual. */
  pensionableAnnual?: number;
  /** Annual basic salary for the 2.5% National Housing Fund. 0 or undefined = no NHF. */
  nhfBasicAnnual?: number;
  /** Annual health insurance (NHIA) contribution deducted from pay. */
  healthInsuranceAnnual?: number;
  /** Annual life insurance / deferred annuity premiums paid. Deductible, not taken from pay. */
  lifeInsuranceAnnual?: number;
  /** Annual interest on a loan for an owner-occupied home. Deductible, not taken from pay. */
  mortgageInterestAnnual?: number;
  /** Annual rent paid on your home. Gives rent relief of 20%, capped at ₦500,000. */
  rentAnnual?: number;
}

export interface Line {
  label: string;
  amount: number;
  note?: string;
}

export interface NigeriaResult {
  grossAnnual: number;
  /** Deductions that come out of pay (pension, NHF, health insurance). */
  payrollDeductions: Line[];
  /** Reliefs that lower taxable income but are not taken from pay (rent, life insurance, mortgage interest). */
  reliefs: Line[];
  taxableAnnual: number;
  bands: BandResult;
  /** True when pay is at or below the national minimum wage, which is exempt. */
  minimumWageExempt: boolean;
  taxAnnual: number;
  netAnnual: number;
  effectiveRate: number;
}

function n(v: number | undefined): number {
  return v && Number.isFinite(v) && v > 0 ? v : 0;
}

function payrollLines(input: NigeriaInput): Line[] {
  const gross = n(input.grossAnnual);
  const lines: Line[] = [];
  if (input.pension) {
    const base = input.pensionableAnnual === undefined ? gross : n(input.pensionableAnnual);
    lines.push({ label: "Pension (8%)", amount: round2(base * NG_PENSION_RATE), note: "8% of basic + housing + transport" });
  }
  const nhfBase = n(input.nhfBasicAnnual);
  if (nhfBase > 0) {
    lines.push({ label: "National Housing Fund (2.5%)", amount: round2(nhfBase * NG_NHF_RATE), note: "2.5% of basic salary" });
  }
  const health = n(input.healthInsuranceAnnual);
  if (health > 0) lines.push({ label: "Health insurance (NHIA)", amount: round2(health) });
  return lines;
}

export function rentRelief(rentAnnual: number | undefined): number {
  return round2(Math.min(n(rentAnnual) * NG_RENT_RELIEF_RATE, NG_RENT_RELIEF_CAP));
}

const sum = (lines: Line[]) => round2(lines.reduce((s, l) => s + l.amount, 0));

/** PAYE under the Nigeria Tax Act 2025 (from 1 January 2026). */
export function nigeriaPaye2026(input: NigeriaInput): NigeriaResult {
  const gross = round2(n(input.grossAnnual));
  const payrollDeductions = payrollLines(input);

  const reliefs: Line[] = [];
  const rent = rentRelief(input.rentAnnual);
  if (rent > 0) reliefs.push({ label: "Rent relief", amount: rent, note: "20% of rent paid, capped at ₦500,000" });
  const life = n(input.lifeInsuranceAnnual);
  if (life > 0) reliefs.push({ label: "Life insurance premium", amount: round2(life) });
  const mortgage = n(input.mortgageInterestAnnual);
  if (mortgage > 0) reliefs.push({ label: "Mortgage interest (own home)", amount: round2(mortgage) });

  const taxableAnnual = round2(Math.max(0, gross - sum(payrollDeductions) - sum(reliefs)));
  const minimumWageExempt = gross > 0 && gross <= NG_MINIMUM_WAGE_MONTHLY * 12;
  const bands = applyBands(minimumWageExempt ? 0 : taxableAnnual, NG_BANDS_2026);
  const taxAnnual = bands.tax;
  const netAnnual = round2(gross - sum(payrollDeductions) - taxAnnual);

  return {
    grossAnnual: gross,
    payrollDeductions,
    reliefs,
    taxableAnnual,
    bands,
    minimumWageExempt,
    taxAnnual,
    netAnnual,
    effectiveRate: gross > 0 ? taxAnnual / gross : 0,
  };
}

export interface Nigeria2025Result {
  craAnnual: number;
  taxableAnnual: number;
  bands: BandResult;
  minimumTaxApplied: boolean;
  taxAnnual: number;
  netAnnual: number;
}

/**
 * PAYE under the old Personal Income Tax Act rules (to 31 December 2025), for comparison.
 * CRA = higher of ₦200,000 or 1% of gross income, plus 20% of gross income, where gross income
 * excludes tax-exempt contributions (pension, NHF, health and life insurance).
 * Minimum tax of 1% of gross income applies when the banded tax is lower.
 */
export function nigeriaPaye2025(input: NigeriaInput): Nigeria2025Result {
  const gross = round2(n(input.grossAnnual));
  const payroll = sum(payrollLines(input));
  const life = n(input.lifeInsuranceAnnual);
  const mortgage = n(input.mortgageInterestAnnual);
  const exempt = payroll + life;

  const grossForCra = Math.max(0, gross - exempt);
  const craAnnual = round2(Math.max(200_000, grossForCra * 0.01) + grossForCra * 0.2);
  const taxableAnnual = round2(Math.max(0, gross - exempt - mortgage - craAnnual));
  const bands = applyBands(taxableAnnual, NG_BANDS_2025);

  const exemptLowIncome = gross > 0 && gross <= NG_MINIMUM_WAGE_MONTHLY * 12;
  const minimumTax = round2(gross * 0.01);
  let taxAnnual = bands.tax;
  let minimumTaxApplied = false;
  if (exemptLowIncome) {
    taxAnnual = 0;
  } else if (gross > 0 && taxAnnual < minimumTax) {
    taxAnnual = minimumTax;
    minimumTaxApplied = true;
  }

  return {
    craAnnual,
    taxableAnnual,
    bands,
    minimumTaxApplied,
    taxAnnual,
    netAnnual: round2(gross - payroll - taxAnnual),
  };
}

/** Simple default case used by salary pages: 8% pension on the full gross, nothing else. */
export function nigeriaSimple(grossMonthly: number) {
  const input: NigeriaInput = { grossAnnual: grossMonthly * 12, pension: true };
  return { input, now: nigeriaPaye2026(input), before: nigeriaPaye2025(input) };
}

/* ——— Self-employed and freelancers ——— */

export interface NigeriaSelfEmployedInput {
  /** Yearly income from your trade, profession or freelance work (in naira). */
  incomeAnnual: number;
  /** Yearly business expenses incurred wholly, exclusively, necessarily and reasonably for the work. */
  expensesAnnual?: number;
  /** Yearly pension contributions you make (for example a personal or micro-pension RSA). */
  pensionAnnual?: number;
  nhfAnnual?: number;
  healthInsuranceAnnual?: number;
  lifeInsuranceAnnual?: number;
  mortgageInterestAnnual?: number;
  rentAnnual?: number;
}

export interface NigeriaSelfEmployedResult {
  incomeAnnual: number;
  expensesAnnual: number;
  profitAnnual: number;
  reliefs: Line[];
  taxableAnnual: number;
  bands: BandResult;
  taxAnnual: number;
  /** Profit left after tax (before your own pension and insurance payments). */
  afterTaxAnnual: number;
  /** Tax as a share of profit. */
  effectiveRate: number;
}

/** Personal income tax for a self-employed individual under the Nigeria Tax Act 2025. */
export function nigeriaSelfEmployed(input: NigeriaSelfEmployedInput): NigeriaSelfEmployedResult {
  const income = round2(n(input.incomeAnnual));
  const expenses = round2(Math.min(n(input.expensesAnnual), income));
  const profit = round2(income - expenses);

  const reliefs: Line[] = [];
  const add = (label: string, v: number | undefined, note?: string) => {
    const amount = round2(n(v));
    if (amount > 0) reliefs.push({ label, amount, note });
  };
  add("Pension contributions", input.pensionAnnual);
  add("National Housing Fund", input.nhfAnnual);
  add("Health insurance (NHIA)", input.healthInsuranceAnnual);
  add("Life insurance premium", input.lifeInsuranceAnnual);
  add("Mortgage interest (own home)", input.mortgageInterestAnnual);
  const rent = rentRelief(input.rentAnnual);
  if (rent > 0) reliefs.push({ label: "Rent relief", amount: rent, note: "20% of rent paid, capped at ₦500,000" });

  const taxableAnnual = round2(Math.max(0, profit - sum(reliefs)));
  const bands = applyBands(taxableAnnual, NG_BANDS_2026);
  return {
    incomeAnnual: income,
    expensesAnnual: expenses,
    profitAnnual: profit,
    reliefs,
    taxableAnnual,
    bands,
    taxAnnual: bands.tax,
    afterTaxAnnual: round2(profit - bands.tax),
    effectiveRate: profit > 0 ? bands.tax / profit : 0,
  };
}

/* ——— Pension (Pension Reform Act 2014) ——— */

/** Minimum employer contribution: 10% of basic + housing + transport. Employee minimum is 8%. */
export const NG_PENSION_EMPLOYER_RATE = 0.1;

export function nigeriaPension(pensionableMonthly: number, employeeRate = NG_PENSION_RATE, employerRate = NG_PENSION_EMPLOYER_RATE) {
  const base = n(pensionableMonthly);
  const employee = round2(base * employeeRate);
  const employer = round2(base * employerRate);
  return { base, employee, employer, totalMonthly: round2(employee + employer), totalAnnual: round2((employee + employer) * 12) };
}

/** Take-home for a monthly gross under the simple case (8% pension on the whole gross). */
export function nigeriaNetMonthly(grossMonthly: number, pension = true): number {
  return nigeriaPaye2026({ grossAnnual: grossMonthly * 12, pension }).netAnnual / 12;
}
