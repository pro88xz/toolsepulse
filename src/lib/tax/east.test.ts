import { test } from "node:test";
import assert from "node:assert/strict";
import { kenyaNssf, kenyaPaye } from "./kenya.ts";
import { gambiaPaye } from "./gambia.ts";
import { bandEdges } from "./bands.ts";
import { KE_BANDS } from "./kenya.ts";
import { GM_BANDS } from "./gambia.ts";

const close = (a: number, b: number, eps = 0.01) => assert.ok(Math.abs(a - b) <= eps, `${a} != ${b}`);

test("Kenya bands match KRA's monthly table", () => {
  assert.deepEqual(bandEdges(KE_BANDS).slice(0, -1).map((e) => e.to), [24_000, 32_333, 500_000, 800_000]);
});

test("Kenya: KES 100,000 gross (published worked figure: net 70,441.65)", () => {
  const r = kenyaPaye({ grossMonthly: 100_000 });
  assert.equal(r.nssf, 6_000);
  assert.equal(r.shif, 2_750);
  assert.equal(r.housingLevy, 1_500);
  assert.equal(r.taxableMonthly, 89_750);
  close(r.payeMonthly, 19_308.35);
  close(r.netMonthly, 70_441.65);
});

test("Kenya NSSF from Feb 2026: Tier I on first KES 9,000, capped at KES 6,480", () => {
  assert.deepEqual(kenyaNssf(9_000), { tier1: 540, tier2: 0, total: 540 });
  assert.equal(kenyaNssf(200_000).total, 6_480);
  assert.equal(kenyaNssf(20_000).total, 1_200);
});

test("Kenya: low pay is covered by personal relief; SHIF minimum KES 300", () => {
  const r = kenyaPaye({ grossMonthly: 20_000 });
  assert.equal(r.payeMonthly, 0);
  assert.equal(kenyaPaye({ grossMonthly: 8_000 }).shif, 300);
});

test("Kenya: top band above KES 800,000", () => {
  const r = kenyaPaye({ grossMonthly: 1_000_000 });
  assert.equal(r.bands.marginalRate, 0.35);
  assert.ok(r.payeMonthly > 0 && r.netMonthly < 1_000_000);
});

test("Gambia bands: D36,000 tax-free, 25% above D76,000", () => {
  assert.deepEqual(bandEdges(GM_BANDS).slice(0, -1).map((e) => e.to), [36_000, 46_000, 56_000, 66_000, 76_000]);
});

test("Gambia: GRA brochure example — D50,000 a month gives D11,333.34", () => {
  // The brochure adds band amounts that were each rounded to the butut first; the exact figure is D11,333.33.
  close(gambiaPaye({ grossMonthly: 50_000 }).payeMonthly, 11_333.34, 0.02);
});

test("Gambia: D3,000 a month or less pays no PAYE; pension is taken after tax", () => {
  assert.equal(gambiaPaye({ grossMonthly: 3_000 }).payeMonthly, 0);
  const r = gambiaPaye({ grossMonthly: 10_000, pensionRate: 0.05 });
  assert.equal(r.pensionMonthly, 500);
  close(r.netMonthly, 10_000 - r.payeMonthly - 500);
});
