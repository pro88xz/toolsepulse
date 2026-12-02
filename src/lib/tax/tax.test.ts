import { test } from "node:test";
import assert from "node:assert/strict";
import { applyBands, bandEdges, type Band } from "./bands.ts";
import { ghanaPaye, GH_BANDS_SEP_2026, GH_BANDS_JAN_2026 } from "./ghana.ts";
import { nigeriaPaye2026, nigeriaPaye2025, rentRelief, NG_BANDS_2026 } from "./nigeria.ts";
import { ghanaVat2025, ghanaVat2026, nigeriaVat } from "./vat.ts";

const close = (a: number, b: number, eps = 0.01) => assert.ok(Math.abs(a - b) <= eps, `${a} != ${b}`);

test("band tables add up to the published thresholds", () => {
  const edges = (bands: readonly Band[]) => bandEdges(bands).slice(0, -1).map((e) => e.to);
  assert.deepEqual(edges(GH_BANDS_SEP_2026), [588, 668, 768, 3_668, 19_668, 50_000]);
  edges(GH_BANDS_JAN_2026).forEach((e, i) => close(e, [490, 600, 730, 3_896.67, 19_896.67, 50_416.67][i]));
  assert.deepEqual(edges(NG_BANDS_2026), [800_000, 3_000_000, 12_000_000, 25_000_000, 50_000_000]);
});

test("applyBands handles zero and negative income", () => {
  assert.equal(applyBands(0, NG_BANDS_2026).tax, 0);
  assert.equal(applyBands(-5, NG_BANDS_2026).tax, 0);
  assert.equal(applyBands(0, NG_BANDS_2026).marginalRate, 0);
});

// Worked examples on monthly chargeable income (published by Akatua, recomputed independently).
const ghanaCases: [number, number, number][] = [
  // chargeable, Sept 2026 PAYE, Jan–Aug 2026 PAYE
  [3_000, 404.6, 415.75],
  [5_000, 854.5, 848.5],
  [10_000, 2_104.5, 2_098.5],
  [20_000, 4_621.1, 4_603.67],
];

for (const [chargeable, sep, jan] of ghanaCases) {
  test(`Ghana PAYE on GH¢${chargeable} chargeable income`, () => {
    close(ghanaPaye({ basicMonthly: chargeable, ssnit: false, schedule: "sep-2026" }).payeMonthly, sep);
    close(ghanaPaye({ basicMonthly: chargeable, ssnit: false, schedule: "jan-2026" }).payeMonthly, jan);
  });
}

test("Ghana SSNIT comes off basic salary before PAYE", () => {
  const r = ghanaPaye({ basicMonthly: 4_000, allowancesMonthly: 1_000, ssnit: true, schedule: "sep-2026" });
  assert.equal(r.grossMonthly, 5_000);
  assert.equal(r.ssnitEmployee, 220);
  assert.equal(r.ssnitEmployer, 520);
  assert.equal(r.chargeableMonthly, 4_780);
  close(r.payeMonthly, 521.5 + (4_780 - 3_668) * 0.25);
  close(r.netMonthly, 5_000 - 220 - r.payeMonthly);
});

test("Ghana income under the tax-free band pays no PAYE", () => {
  assert.equal(ghanaPaye({ basicMonthly: 588, ssnit: false, schedule: "sep-2026" }).payeMonthly, 0);
});

test("Nigeria 2026: ₦300,000 a month with 8% pension", () => {
  const r = nigeriaPaye2026({ grossAnnual: 3_600_000, pension: true });
  assert.equal(r.payrollDeductions[0].amount, 288_000);
  assert.equal(r.taxableAnnual, 3_312_000);
  assert.equal(r.taxAnnual, 386_160); // 15% of 2.2m + 18% of 312k
  assert.equal(r.netAnnual, 3_600_000 - 288_000 - 386_160);
});

test("Nigeria 2025 rules for the same pay (CRA, old bands)", () => {
  const r = nigeriaPaye2025({ grossAnnual: 3_600_000, pension: true });
  assert.equal(r.craAnnual, 862_400);
  assert.equal(r.taxableAnnual, 2_449_600);
  close(r.taxAnnual, 224_000 + 849_600 * 0.21); // 402,416
});

test("Nigeria minimum wage is exempt", () => {
  const r = nigeriaPaye2026({ grossAnnual: 70_000 * 12, pension: true });
  assert.equal(r.minimumWageExempt, true);
  assert.equal(r.taxAnnual, 0);
});

test("Nigeria rent relief is 20% of rent, capped at ₦500,000", () => {
  assert.equal(rentRelief(1_000_000), 200_000);
  assert.equal(rentRelief(3_000_000), 500_000);
  assert.equal(rentRelief(undefined), 0);
  const r = nigeriaPaye2026({ grossAnnual: 6_000_000, pension: true, rentAnnual: 1_500_000 });
  assert.equal(r.taxableAnnual, 6_000_000 - 480_000 - 300_000);
});

test("Nigeria top band: ₦60m taxable", () => {
  const r = nigeriaPaye2026({ grossAnnual: 60_000_000, pension: false });
  assert.equal(r.taxAnnual, 330_000 + 1_620_000 + 2_730_000 + 5_750_000 + 2_500_000);
  assert.equal(r.bands.marginalRate, 0.25);
});

test("VAT: Nigeria 7.5%, Ghana 20% from 2026 and 21.9% before", () => {
  assert.equal(nigeriaVat(1_000, "add").gross, 1_075);
  assert.equal(nigeriaVat(1_075, "remove").net, 1_000);
  const gh = ghanaVat2026(100, "add");
  assert.equal(gh.gross, 120);
  assert.deepEqual(gh.parts.map((p) => p.amount), [15, 2.5, 2.5]);
  assert.equal(ghanaVat2026(120, "remove").net, 100);
  assert.equal(ghanaVat2025(100, "add").gross, 121.9);
  close(ghanaVat2025(121.9, "remove").net, 100);
});
