"use client";

import { useMemo, useState } from "react";
import { ghanaPaye, ghanaSsnit } from "@/lib/tax/ghana";
import { cedi, formatTyped, parseAmount } from "@/lib/format";
import { Disclaimer } from "./ui";
import { BigFigure, CalcGrid, Facts, LedgerTable } from "./ledger";
import { MoneyInput, ShareRow, useInitialSearch, shareQuery } from "./calc-kit";

export default function SsnitCalculator() {
  const search = useInitialSearch();
  const q = search ?? "";
  return <Calculator key={q} search={q} linkable={search !== null} />;
}

function Calculator({ search, linkable }: { search: string; linkable: boolean }) {
  const q = new URLSearchParams(search);
  const [basic, setBasic] = useState(formatTyped(q.get("basic") ?? "5000"));
  const [years, setYears] = useState(q.get("years") ?? "10");
  const b = parseAmount(basic);
  const y = Math.min(Math.max(Math.round(parseAmount(years)), 0), 50);
  const s = useMemo(() => ghanaSsnit(b), [b]);
  const saving = useMemo(
    () =>
      ghanaPaye({ basicMonthly: b, ssnit: false, schedule: "sep-2026" }).payeMonthly -
      ghanaPaye({ basicMonthly: b, ssnit: true, schedule: "sep-2026" }).payeMonthly,
    [b],
  );

  const query = shareQuery({ basic: b, years: years === "10" ? undefined : years }, linkable);

  return (
    <CalcGrid
      form={
        <>
          <p className="kicker">Your monthly pay</p>
          <MoneyInput id="ss-basic" label="Basic salary per month" unit="GH₵" large value={basic} onChange={setBasic} hint="SSNIT is charged on basic salary only, not allowances." />
          <div>
            <label htmlFor="ss-years" className="field-label">
              Years of contributions
            </label>
            <div className="input">
              <input id="ss-years" inputMode="numeric" value={years} onChange={(e) => setYears(e.target.value.replace(/[^0-9]/g, ""))} />
              <span className="unit unit-end">years</span>
            </div>
          </div>
        </>
      }
      result={
        <>
          <BigFigure kicker="Total SSNIT contribution" value={cedi(s.total)} suffix="a month" sub={`18.5% of basic salary · ${cedi(s.total * 12)} a year`} />
          <LedgerTable
            className="mt-6"
            cols={["Monthly", "Yearly"]}
            rows={[
              { label: "You pay (5.5%)", sub: "Deducted from your pay, before PAYE", values: [cedi(s.employee), cedi(s.employee * 12)] },
              { label: "Employer pays (13%)", sub: "On top of your pay", values: [cedi(s.employer), cedi(s.employer * 12)] },
              { label: "Total (18.5%)", values: [cedi(s.total), cedi(s.total * 12)], total: true },
            ]}
          />
          <h3 className="kicker mb-1 mt-8">Where it goes</h3>
          <LedgerTable
            cols={["Monthly", "Yearly"]}
            rows={[
              { label: "Tier 1 — SSNIT pension (11%)", sub: "Basic national pension, paid monthly in retirement", values: [cedi(s.tier1Pension), cedi(s.tier1Pension * 12)] },
              { label: "Tier 1 — NHIS (2.5%)", sub: "Passed to the National Health Insurance Scheme", values: [cedi(s.tier1Nhis), cedi(s.tier1Nhis * 12)] },
              { label: "Tier 2 (5%)", sub: "Your occupational pension account, privately managed", values: [cedi(s.tier2), cedi(s.tier2 * 12)] },
            ]}
          />
          <Facts
            items={[
              { label: "PAYE saved by your SSNIT", value: `${cedi(saving)}/mo` },
              { label: `Tier 2 over ${y} years`, value: cedi(s.tier2 * 12 * y) },
              { label: `All SSNIT over ${y} years`, value: cedi(s.total * 12 * y) },
            ]}
          />
          <p className="mt-4 text-sm text-ink-2">Totals over time are before any investment returns, at today’s salary.</p>
          <ShareRow query={query} text={`SSNIT on my salary: ${cedi(s.total)} a month in total.`} />
          <Disclaimer />
        </>
      }
    />
  );
}
