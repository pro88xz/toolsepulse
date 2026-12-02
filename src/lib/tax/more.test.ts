import { test } from "node:test";
import assert from "node:assert/strict";
import { sierraLeonePaye, sierraLeoneSimple } from "./sierraLeone.ts";
import { liberiaIncomeTax } from "./liberia.ts";
import { solveGross } from "./grossup.ts";
import { nigeriaNetMonthly, nigeriaPension, nigeriaSelfEmployed } from "./nigeria.ts";
import { ghanaBonusTax, ghanaNetMonthly, ghanaOvertimeTax, ghanaPaye, ghanaSsnit } from "./ghana.ts";

const close = (a: number, b: number, eps = 0.01) => assert.ok(Math.abs(a - b) <= eps, `${a} != ${b}`);

test("Sierra Leone: NRA Tax Guide 2022 worked example (Box 1), converted to new leones", () => {
  // Mr X, January 2021, in old leones ÷ 1,000. The example used the older Le 500,000 allowance threshold.
  const r = sierraLeonePaye({
    basicMonthly: 5_652,
    allowancesMonthly: 7_008.48,
    otherTaxableMonthly: 500 + 1_500 + 5_652 + 450 + 5_625, // tips, award, bonus, overtime, leave allowance above basic
    nassit: true,
    allowanceThreshold: 500,
  });
  assert.equal(r.nassitEmployee, 282.6);
  close(r.chargeableMonthly, 25_604.88);
  close(r.payeMonthly, 7_321.46); // Guide: PAYE due 7,321,464 old leones
});

test("Sierra Leone: income inside the tax-free band, and default NLe 600 allowance threshold", () => {
  assert.equal(sierraLeonePaye({ basicMonthly: 600, nassit: false }).payeMonthly, 0);
  const r = sierraLeonePaye({ basicMonthly: 2_000, allowancesMonthly: 800, nassit: true });
  assert.equal(r.taxFreeAllowances, 600);
  assert.equal(r.chargeableMonthly, 2_000 - 100 + 200);
  close(r.payeMonthly, 90 + 120 + 0.25 * 300); // 2,100 chargeable
  assert.equal(sierraLeoneSimple(5_000).nassitEmployer, 500);
});

test("Liberia: US$3,000 a month at 190 LRD/USD", () => {
  const r = liberiaIncomeTax({ grossMonthly: 3_000, currency: "USD", lrdPerUsd: 190, nasscorpRate: 0.04 });
  assert.equal(r.taxableAnnualLrd, 6_840_000);
  assert.equal(r.bands.tax, 1_606_500); // L$96,500 + 25% of the excess over L$800,000
  close(r.taxMonthly, 704.61);
  close(r.nasscorpMonthly, 120);
  close(r.netMonthly, 3_000 - 704.61 - 120);
});

test("Liberia: under L$70,000 a year pays nothing", () => {
  assert.equal(liberiaIncomeTax({ grossMonthly: 5_000, currency: "LRD", lrdPerUsd: 0, nasscorpRate: 0 }).taxMonthly, 0);
});

test("Net to gross round-trips for Nigeria and Ghana", () => {
  close(solveGross(nigeriaNetMonthly(300_000), (g) => nigeriaNetMonthly(g)), 300_000, 0.02);
  close(solveGross(ghanaNetMonthly(5_000), (g) => ghanaNetMonthly(g)), 5_000, 0.02);
  const g = solveGross(250_000, (x) => nigeriaNetMonthly(x));
  close(nigeriaNetMonthly(g), 250_000, 0.02);
  assert.equal(solveGross(0, (x) => x), 0);
});

test("Nigeria self-employed: profit after expenses, rent relief, bands", () => {
  const r = nigeriaSelfEmployed({ incomeAnnual: 10_000_000, expensesAnnual: 2_000_000, rentAnnual: 1_000_000 });
  assert.equal(r.profitAnnual, 8_000_000);
  assert.equal(r.taxableAnnual, 7_800_000);
  assert.equal(r.taxAnnual, 330_000 + 0.18 * 4_800_000);
  assert.equal(nigeriaSelfEmployed({ incomeAnnual: 500_000, expensesAnnual: 900_000 }).profitAnnual, 0);
});

test("Nigeria pension: 8% employee, 10% employer", () => {
  const p = nigeriaPension(200_000);
  assert.equal(p.employee, 16_000);
  assert.equal(p.employer, 20_000);
  assert.equal(p.totalAnnual, 432_000);
});

test("Ghana SSNIT tiers add up to 18.5%", () => {
  const s = ghanaSsnit(5_000);
  assert.equal(s.employee + s.employer, s.total);
  assert.equal(s.tier1 + s.tier2, s.total);
  assert.equal(s.tier1Nhis + s.tier1Pension, s.tier1);
  assert.deepEqual([s.employee, s.employer, s.tier1, s.tier2], [275, 650, 675, 250]);
});

test("Ghana bonus: 15% of annual basic at 5%, excess taxed as pay", () => {
  const r = ghanaBonusTax({ basicMonthly: 5_000, ssnit: true, schedule: "sep-2026", bonus: 12_000 });
  assert.equal(r.limit, 9_000);
  assert.equal(r.finalTax, 450);
  assert.equal(r.excess, 3_000);
  const base = ghanaPaye({ basicMonthly: 5_000, ssnit: true, schedule: "sep-2026" }).payeMonthly;
  const withExcess = ghanaPaye({ basicMonthly: 5_000, allowancesMonthly: 3_000, ssnit: true, schedule: "sep-2026" }).payeMonthly;
  close(r.excessTax, withExcess - base);
  close(r.excessTax, 750);
  // An earlier bonus uses up the concession first
  assert.equal(ghanaBonusTax({ basicMonthly: 5_000, ssnit: true, schedule: "sep-2026", bonus: 2_000, bonusPaidEarlierThisYear: 8_000 }).atConcession, 1_000);
});

test("Ghana overtime: junior staff concession vs normal PAYE", () => {
  const j = ghanaOvertimeTax({ basicMonthly: 1_000, ssnit: true, schedule: "sep-2026", overtime: 700, juniorStaff: true });
  assert.equal(j.qualifies, true);
  assert.equal(j.tax, 45); // 500 at 5% + 200 at 10%
  const s = ghanaOvertimeTax({ basicMonthly: 2_000, ssnit: true, schedule: "sep-2026", overtime: 700, juniorStaff: true });
  assert.equal(s.qualifies, false); // GH₵24,000 a year is above the GH₵18,000 cap
  assert.ok(s.tax > 0);
});
