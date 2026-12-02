import { round2 } from "./bands.ts";

export type VatMode = "add" | "remove";

export interface VatPart {
  label: string;
  rate: number;
  amount: number;
}

export interface VatResult {
  /** Price before tax. */
  net: number;
  /** Total tax. */
  tax: number;
  /** Price including tax. */
  gross: number;
  parts: VatPart[];
  totalRate: number;
}

function n(v: number): number {
  return Number.isFinite(v) && v > 0 ? v : 0;
}

/**
 * Generic VAT where every component is charged on the same net value
 * (Nigeria VAT; Ghana VAT, NHIL and GETFund from 1 January 2026).
 */
function flat(amount: number, mode: VatMode, components: { label: string; rate: number }[]): VatResult {
  const totalRate = components.reduce((s, c) => s + c.rate, 0);
  const value = n(amount);
  const net = mode === "add" ? value : value / (1 + totalRate);
  const parts = components.map((c) => ({ label: c.label, rate: c.rate, amount: round2(net * c.rate) }));
  const tax = round2(net * totalRate);
  return { net: round2(net), tax, gross: round2(net + tax), parts, totalRate };
}

/** Nigeria VAT at 7.5% (Nigeria Tax Act 2025). */
export function nigeriaVat(amount: number, mode: VatMode): VatResult {
  return flat(amount, mode, [{ label: "VAT", rate: 0.075 }]);
}

/**
 * Ghana from 1 January 2026 (Value Added Tax Act, 2025, Act 1151):
 * VAT 15% + NHIL 2.5% + GETFund levy 2.5%, all on the same value — 20% in total.
 * The 1% COVID-19 levy no longer applies.
 */
export function ghanaVat2026(amount: number, mode: VatMode): VatResult {
  return flat(amount, mode, [
    { label: "VAT", rate: 0.15 },
    { label: "NHIL", rate: 0.025 },
    { label: "GETFund levy", rate: 0.025 },
  ]);
}

/**
 * Ghana before 2026, for comparison: NHIL 2.5% + GETFund 2.5% + COVID-19 levy 1% on the value,
 * then VAT 15% on the value plus those levies — 21.9% in total.
 */
export function ghanaVat2025(amount: number, mode: VatMode): VatResult {
  const value = n(amount);
  const totalRate = 0.06 + 0.15 * 1.06; // 0.219
  const net = mode === "add" ? value : value / (1 + totalRate);
  const nhil = net * 0.025;
  const getfund = net * 0.025;
  const covid = net * 0.01;
  const vat = (net + nhil + getfund + covid) * 0.15;
  const parts = [
    { label: "NHIL", rate: 0.025, amount: round2(nhil) },
    { label: "GETFund levy", rate: 0.025, amount: round2(getfund) },
    { label: "COVID-19 levy", rate: 0.01, amount: round2(covid) },
    { label: "VAT (on value + levies)", rate: 0.15, amount: round2(vat) },
  ];
  const tax = round2(nhil + getfund + covid + vat);
  return { net: round2(net), tax, gross: round2(net + tax), parts, totalRate };
}
