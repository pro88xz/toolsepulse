"use client";

import Link from "next/link";
import Flag from "./Flag";
import { useMemo, useState } from "react";
import { nigeriaSimple } from "@/lib/tax/nigeria";
import { ghanaSimple } from "@/lib/tax/ghana";
import { sierraLeoneSimple } from "@/lib/tax/sierraLeone";
import { liberiaIncomeTax } from "@/lib/tax/liberia";
import { kenyaSimple } from "@/lib/tax/kenya";
import { gambiaSimple } from "@/lib/tax/gambia";
import { formatTyped, money, moneyShort, parseAmount, pct, type Country } from "@/lib/format";
import { markCalculatorUse } from "@/lib/analytics";

interface Desk {
  code: string;
  name: string;
  unit: string;
  start: string;
  label: string;
  contribution: string;
  note: string;
  chips: number[];
  chipHref: (n: number) => string;
  fullHref: (n: number) => string;
  compute: (n: number) => { net: number; tax: number; contribution: number; rate: number };
}

const DESKS: Record<Country, Desk> = {
  ng: {
    code: "NG",
    name: "Nigeria",
    unit: "₦",
    start: "300000",
    label: "Gross salary per month",
    contribution: "Pension (8%)",
    note: "Nigeria Tax Act 2025",
    chips: [100_000, 200_000, 300_000, 500_000, 1_000_000],
    chipHref: (n) => `/nigeria/salary/${n}`,
    fullHref: (n) => `/nigeria/paye-calculator?gross=${n}`,
    compute: (n) => {
      const { now } = nigeriaSimple(n);
      return { net: now.netAnnual / 12, tax: now.taxAnnual / 12, contribution: (now.payrollDeductions[0]?.amount ?? 0) / 12, rate: now.effectiveRate };
    },
  },
  gh: {
    code: "GH",
    name: "Ghana",
    unit: "GH₵",
    start: "5000",
    label: "Basic salary per month",
    contribution: "SSNIT (5.5%)",
    note: "PAYE bands from 1 Sept 2026",
    chips: [2_000, 3_000, 5_000, 10_000, 20_000],
    chipHref: (n) => `/ghana/salary/${n}`,
    fullHref: (n) => `/ghana/paye-calculator?basic=${n}`,
    compute: (n) => {
      const { now } = ghanaSimple(n);
      return { net: now.netMonthly, tax: now.payeMonthly, contribution: now.ssnitEmployee, rate: now.effectiveRate };
    },
  },
  sl: {
    code: "SL",
    name: "Sierra Leone",
    unit: "NLe",
    start: "3000",
    label: "Basic salary per month",
    contribution: "NASSIT (5%)",
    note: "NRA bands, new leones",
    chips: [1_000, 2_000, 3_000, 5_000, 10_000],
    chipHref: (n) => `/sierra-leone/salary/${n}`,
    fullHref: (n) => `/sierra-leone/paye-calculator?basic=${n}`,
    compute: (n) => {
      const r = sierraLeoneSimple(n);
      return { net: r.netMonthly, tax: r.payeMonthly, contribution: r.nassitEmployee, rate: r.effectiveRate };
    },
  },
  lr: {
    code: "LR",
    name: "Liberia",
    unit: "L$",
    start: "100000",
    label: "Gross salary per month (Liberian dollars)",
    contribution: "NASSCORP (4%)",
    note: "Paid in US$? Open the full calculator",
    chips: [],
    chipHref: () => "/liberia/income-tax-calculator",
    fullHref: (n) => `/liberia/income-tax-calculator?cur=LRD&gross=${n}`,
    compute: (n) => {
      const r = liberiaIncomeTax({ grossMonthly: n, currency: "LRD", lrdPerUsd: 1, nasscorpRate: 0.04 });
      return { net: r.netMonthly, tax: r.taxMonthly, contribution: r.nasscorpMonthly, rate: r.effectiveRate };
    },
  },
  ke: {
    code: "KE",
    name: "Kenya",
    unit: "KES",
    start: "100000",
    label: "Gross salary per month",
    contribution: "NSSF, SHIF, levy",
    note: "KRA bands · NSSF from Feb 2026",
    chips: [30_000, 50_000, 100_000, 200_000, 500_000],
    chipHref: (n) => `/kenya/salary/${n}`,
    fullHref: (n) => `/kenya/paye-calculator?gross=${n}`,
    compute: (n) => {
      const r = kenyaSimple(n);
      return { net: r.netMonthly, tax: r.payeMonthly, contribution: r.nssf + r.shif + r.housingLevy, rate: r.effectiveRate };
    },
  },
  gm: {
    code: "GM",
    name: "The Gambia",
    unit: "D",
    start: "15000",
    label: "Gross salary per month",
    contribution: "Pension",
    note: "GRA bands · pension not included",
    chips: [5_000, 10_000, 15_000, 25_000, 50_000],
    chipHref: (n) => `/gambia/salary/${n}`,
    fullHref: (n) => `/gambia/paye-calculator?gross=${n}`,
    compute: (n) => {
      const r = gambiaSimple(n);
      return { net: r.netMonthly, tax: r.payeMonthly, contribution: r.pensionMonthly, rate: r.effectiveRate };
    },
  },
};

const ORDER: Country[] = ["ng", "gh", "ke", "sl", "lr", "gm"];

export default function QuickCalc() {
  const [country, setCountry] = useState<Country>("ng");
  const [amounts, setAmounts] = useState<Record<Country, string>>(() => ({
    ng: formatTyped(DESKS.ng.start),
    gh: formatTyped(DESKS.gh.start),
    sl: formatTyped(DESKS.sl.start),
    lr: formatTyped(DESKS.lr.start),
    ke: formatTyped(DESKS.ke.start),
    gm: formatTyped(DESKS.gm.start),
  }));

  const desk = DESKS[country];
  const value = parseAmount(amounts[country]);
  const r = useMemo(() => desk.compute(value), [desk, value]);
  const fmt = (n: number) => money(country, n);

  return (
    <div className="quick panel">
      <div role="tablist" aria-label="Country" className="quick-tabs">
        {ORDER.map((c) => (
          <button
            key={c}
            type="button"
            role="tab"
            id={`qc-tab-${c}`}
            aria-selected={c === country}
            aria-controls="qc-panel"
            onClick={() => setCountry(c)}
          >
            <Flag code={c} size={26} />
            <span className="quick-tab-name">{DESKS[c].name}</span>
          </button>
        ))}
      </div>

      <div id="qc-panel" role="tabpanel" aria-labelledby={`qc-tab-${country}`} className="p-5 sm:p-6">
        <label htmlFor="qc-amount" className="field-label">
          {desk.label}
        </label>
        <div className="input input-lg">
          <span className="unit" aria-hidden="true">
            {desk.unit}
          </span>
          <input
            id="qc-amount"
            inputMode="decimal"
            autoComplete="off"
            value={amounts[country]}
            onChange={(e) => {
              markCalculatorUse();
              const v = e.target.value.replace(/[^0-9.,]/g, "");
              setAmounts((a) => ({ ...a, [country]: v }));
            }}
            onBlur={() => setAmounts((a) => ({ ...a, [country]: formatTyped(a[country]) }))}
          />
        </div>

        <div className="mt-6" aria-live="polite">
          <p className="kicker">Take-home pay</p>
          <p className="figure mt-2 text-[2.6rem] sm:text-[3.4rem]">
            {fmt(r.net)}
            <span className="ml-2 font-sans text-base font-normal tracking-normal text-ink-3">a month</span>
          </p>
          <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-rule pt-4 text-sm">
            <div>
              <dt className="text-ink-3">Income tax</dt>
              <dd className="mt-0.5 font-semibold text-tax">{fmt(r.tax)}</dd>
            </div>
            <div>
              <dt className="text-ink-3">{desk.contribution}</dt>
              <dd className="mt-0.5 font-semibold text-tax">{fmt(r.contribution)}</dd>
            </div>
            <div>
              <dt className="text-ink-3">Tax rate</dt>
              <dd className="mt-0.5 font-semibold">{pct(r.rate)}</dd>
            </div>
          </dl>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <Link href={desk.fullHref(value)} className="btn btn-primary">
            See the full breakdown →
          </Link>
          <span className="text-xs text-ink-3">{desk.note}</span>
        </div>

        {desk.chips.length > 0 && (
          <div className="mt-5 border-t border-rule pt-4">
            <p className="kicker mb-2">Popular salaries</p>
            <ul className="flex flex-wrap gap-2">
              {desk.chips.map((n) => (
                <li key={n}>
                  <Link href={desk.chipHref(n)} className="chip">
                    {moneyShort(country, n)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
