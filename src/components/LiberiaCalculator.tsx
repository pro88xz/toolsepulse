"use client";

import { useMemo, useState } from "react";
import { liberiaIncomeTax, LR_NASSCORP_EMPLOYEE_DEFAULT, type LiberiaCurrency } from "@/lib/tax/liberia";
import { formatTyped, lrd, parseAmount, pct, usd } from "@/lib/format";
import { BandTable, Disclaimer } from "./ui";
import { BigFigure, CalcGrid, Facts, LedgerTable } from "./ledger";
import { MoneyInput, Segmented, ShareRow, useInitialSearch, shareQuery } from "./calc-kit";

export default function LiberiaCalculator() {
  const search = useInitialSearch();
  const q = search ?? "";
  return <Calculator key={q} search={q} linkable={search !== null} />;
}

function Calculator({ search, linkable }: { search: string; linkable: boolean }) {
  const q = new URLSearchParams(search);
  const [cur, setCur] = useState<LiberiaCurrency>(q.get("cur") === "LRD" ? "LRD" : "USD");
  const [gross, setGross] = useState(formatTyped(q.get("gross") ?? "1000"));
  const [fx, setFx] = useState(formatTyped(q.get("fx") ?? ""));
  const [nass, setNass] = useState(q.get("nass") ?? String(LR_NASSCORP_EMPLOYEE_DEFAULT * 100));

  const rate = parseAmount(fx);
  const nassRate = Math.min(parseAmount(nass), 100) / 100;
  const r = useMemo(
    () => liberiaIncomeTax({ grossMonthly: parseAmount(gross), currency: cur, lrdPerUsd: rate, nasscorpRate: nassRate }),
    [gross, cur, rate, nassRate],
  );

  const query = shareQuery({ gross: parseAmount(gross), cur: cur === "LRD" ? "LRD" : undefined, fx: rate, nass: nass === "4" ? undefined : nass }, linkable);

  const fmt = cur === "USD" ? usd : lrd;
  const needsRate = cur === "USD" && rate <= 0;

  return (
    <CalcGrid
      form={
        <>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="kicker">Your monthly pay</p>
            <Segmented<LiberiaCurrency>
              label="Salary currency"
              value={cur}
              onChange={setCur}
              options={[
                { value: "USD", label: "US dollars" },
                { value: "LRD", label: "Liberian dollars" },
              ]}
            />
          </div>
          <MoneyInput id="lr-gross" label="Gross salary per month" unit={cur === "USD" ? "US$" : "L$"} large value={gross} onChange={setGross} />
          {cur === "USD" && (
            <MoneyInput
              id="lr-fx"
              label="Exchange rate (L$ per US$1)"
              unit="L$"
              value={fx}
              onChange={setFx}
              placeholder="e.g. 190"
              hint="Tax is worked out in Liberian dollars. Use the rate your employer or the Central Bank of Liberia applies."
            />
          )}
          <div>
            <label htmlFor="lr-nass" className="field-label">
              NASSCORP employee contribution
            </label>
            <div className="input">
              <input id="lr-nass" inputMode="decimal" value={nass} onChange={(e) => setNass(e.target.value.replace(/[^0-9.]/g, ""))} />
              <span className="unit unit-end">%</span>
            </div>
            <span className="field-hint">4% is the most widely published rate. Check your payslip.</span>
          </div>
        </>
      }
      result={
        needsRate ? (
          <p className="text-ink-2">Enter the exchange rate to work out the tax, which is charged in Liberian dollars.</p>
        ) : (
          <>
            <BigFigure kicker="Take-home pay" value={fmt(r.netMonthly)} suffix="a month" sub={`${fmt(r.netMonthly * 12)} a year`} />
            <LedgerTable
              className="mt-6"
              cols={["Monthly", "Yearly"]}
              rows={[
                { label: "Gross salary", values: [fmt(r.grossMonthly), fmt(r.grossMonthly * 12)] },
                { label: `NASSCORP (${pct(nassRate)})`, values: [fmt(r.nasscorpMonthly), fmt(r.nasscorpMonthly * 12)], out: true },
                { label: "Income tax", values: [fmt(r.taxMonthly), fmt(r.taxMonthly * 12)], out: true },
                { label: "Take-home pay", values: [fmt(r.netMonthly), fmt(r.netMonthly * 12)], total: true },
              ]}
            />
            <Facts
              items={[
                { label: "Taxable income (year)", value: lrd(r.taxableAnnualLrd) },
                { label: "Effective tax rate", value: pct(r.effectiveRate) },
                { label: "Top band", value: pct(r.bands.marginalRate) },
              ]}
            />
            <h3 className="kicker mb-3 mt-8">How the tax was worked out (yearly, Liberian dollars)</h3>
            <BandTable rows={r.bands.rows} country="lr" caption="Liberia income tax bands applied to yearly income" />
            <ShareRow query={query} text={`My take-home pay in Liberia: ${fmt(r.netMonthly)} a month.`} />
            <Disclaimer />
          </>
        )
      }
    />
  );
}
