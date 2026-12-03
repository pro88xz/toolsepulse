"use client";

import { useMemo, useState } from "react";
import { gambiaPaye } from "@/lib/tax/gambia";
import { dalasi, formatTyped, parseAmount, pct } from "@/lib/format";
import { BandTable, Disclaimer } from "./ui";
import { BigFigure, CalcGrid, Facts, LedgerTable } from "./ledger";
import { MoneyInput, ShareRow, shareQuery, useInitialSearch } from "./calc-kit";
import { markCalculatorUse } from "@/lib/analytics";

export default function GambiaCalculator({ initialGross = 15_000, linkable = true }: { initialGross?: number; linkable?: boolean }) {
  const search = useInitialSearch();
  const q = linkable ? (search ?? "") : "";
  return <Calculator key={q} search={q} initialGross={initialGross} linkable={linkable && search !== null} />;
}

function Calculator({ search, initialGross, linkable }: { search: string; initialGross: number; linkable: boolean }) {
  const q = new URLSearchParams(search);
  const [gross, setGross] = useState(formatTyped(q.get("gross") ?? String(initialGross)));
  const [pension, setPension] = useState(q.get("pension") ?? "");
  const pensionRate = Math.min(parseAmount(pension), 100) / 100;
  const r = useMemo(() => gambiaPaye({ grossMonthly: parseAmount(gross), pensionRate }), [gross, pensionRate]);
  const query = shareQuery({ gross: parseAmount(gross), pension: parseAmount(pension) }, linkable);

  return (
    <CalcGrid
      form={
        <>
          <p className="kicker">Your monthly pay</p>
          <MoneyInput
            id="gm-gross"
            label="Gross salary per month"
            unit="D"
            large
            value={gross}
            onChange={setGross}
            hint="Salary plus all allowances, bonuses and overtime: PAYE is charged on total employment income."
          />
          <div>
            <label htmlFor="gm-pension" className="field-label">
              Pension or social security deducted from your pay (optional)
            </label>
            <div className="input">
              <input
                id="gm-pension"
                inputMode="decimal"
                placeholder="0"
                value={pension}
                onChange={(e) => {
                  markCalculatorUse();
                  setPension(e.target.value.replace(/[^0-9.]/g, ""));
                }}
              />
              <span className="unit unit-end">%</span>
            </div>
            <span className="field-hint">Copy the rate from your payslip. It does not reduce your PAYE: no deductions are allowed.</span>
          </div>
        </>
      }
      result={
        <>
          <BigFigure kicker="Take-home pay" value={dalasi(r.netMonthly)} suffix="a month" sub={`${dalasi(r.netMonthly * 12)} a year`} />
          <LedgerTable
            className="mt-6"
            cols={["Monthly", "Yearly"]}
            rows={[
              { label: "Gross salary", values: [dalasi(r.grossMonthly), dalasi(r.annualIncome)] },
              { label: "PAYE income tax", values: [dalasi(r.payeMonthly), dalasi(r.bands.tax)], out: true },
              ...(r.pensionMonthly > 0
                ? [{ label: `Pension (${pct(pensionRate)})`, values: [dalasi(r.pensionMonthly), dalasi(r.pensionMonthly * 12)], out: true }]
                : []),
              { label: "Take-home pay", values: [dalasi(r.netMonthly), dalasi(r.netMonthly * 12)], total: true },
            ]}
          />
          <Facts
            items={[
              { label: "Yearly income", value: dalasi(r.annualIncome) },
              { label: "Effective rate", value: pct(r.effectiveRate) },
              { label: "Top band", value: pct(r.bands.marginalRate) },
            ]}
          />
          <h3 className="kicker mb-3 mt-8">How the tax was worked out (yearly)</h3>
          <BandTable rows={r.bands.rows} country="gm" caption="Gambia employment income tax bands applied to yearly income" />
          <ShareRow query={query} text={`My take-home pay in The Gambia: ${dalasi(r.netMonthly)} a month.`} />
          <Disclaimer />
        </>
      }
    />
  );
}
