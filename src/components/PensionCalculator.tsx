"use client";

import { useMemo, useState } from "react";
import { NG_BANDS_2026, NG_MINIMUM_WAGE_MONTHLY, nigeriaPension } from "@/lib/tax/nigeria";
import { applyBands } from "@/lib/tax/bands";
import { formatTyped, naira, parseAmount } from "@/lib/format";
import { Disclaimer } from "./ui";
import { BigFigure, CalcGrid, Facts, LedgerTable } from "./ledger";
import { MoneyInput, ShareRow, useInitialSearch, shareQuery } from "./calc-kit";

export default function PensionCalculator() {
  const search = useInitialSearch();
  const q = search ?? "";
  return <Calculator key={q} search={q} linkable={search !== null} />;
}

function Calculator({ search, linkable }: { search: string; linkable: boolean }) {
  const q = new URLSearchParams(search);
  const [basic, setBasic] = useState(formatTyped(q.get("basic") ?? "150000"));
  const [housing, setHousing] = useState(formatTyped(q.get("housing") ?? "60000"));
  const [transport, setTransport] = useState(formatTyped(q.get("transport") ?? "40000"));
  const [other, setOther] = useState(formatTyped(q.get("other") ?? ""));
  const [empRate, setEmpRate] = useState(q.get("ee") ?? "8");
  const [erRate, setErRate] = useState(q.get("er") ?? "10");
  const [years, setYears] = useState(q.get("years") ?? "10");

  const bht = parseAmount(basic) + parseAmount(housing) + parseAmount(transport);
  const gross = bht + parseAmount(other);
  const ee = Math.max(parseAmount(empRate), 0) / 100;
  const er = Math.max(parseAmount(erRate), 0) / 100;
  const y = Math.min(Math.max(Math.round(parseAmount(years)), 0), 50);

  const p = useMemo(() => nigeriaPension(bht, ee, er), [bht, ee, er]);
  // Tax saved = tax on gross minus tax on (gross − your pension contribution), using the 2026 bands.
  const saving = useMemo(() => {
    if (gross * 12 <= NG_MINIMUM_WAGE_MONTHLY * 12) return 0;
    const without = applyBands(gross * 12, NG_BANDS_2026).tax;
    const withP = applyBands(gross * 12 - p.employee * 12, NG_BANDS_2026).tax;
    return (without - withP) / 12;
  }, [gross, p.employee]);

  const query = shareQuery(
    { basic: parseAmount(basic), housing: parseAmount(housing), transport: parseAmount(transport), other: parseAmount(other), ee: empRate === "8" ? undefined : empRate, er: erRate === "10" ? undefined : erRate, years: years === "10" ? undefined : years },
    linkable,
  );

  const rateInput = (id: string, label: string, value: string, set: (v: string) => void, hint: string) => (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <div className="input">
        <input id={id} inputMode="decimal" value={value} onChange={(e) => set(e.target.value.replace(/[^0-9.]/g, ""))} />
        <span className="unit unit-end">%</span>
      </div>
      <span className="field-hint">{hint}</span>
    </div>
  );

  return (
    <CalcGrid
      form={
        <>
          <p className="kicker">Your monthly pay</p>
          <MoneyInput id="pen-basic" label="Basic salary per month" unit="₦" large value={basic} onChange={setBasic} />
          <MoneyInput id="pen-housing" label="Housing allowance per month" unit="₦" value={housing} onChange={setHousing} />
          <MoneyInput id="pen-transport" label="Transport allowance per month" unit="₦" value={transport} onChange={setTransport} />
          <MoneyInput id="pen-other" label="Other allowances per month" unit="₦" value={other} onChange={setOther} hint="Not pensionable, but used to work out your tax saving." />
          <div className="grid grid-cols-2 gap-4">
            {rateInput("pen-ee", "Your contribution", empRate, setEmpRate, "Minimum 8%")}
            {rateInput("pen-er", "Employer contribution", erRate, setErRate, "Minimum 10%")}
          </div>
          <div>
            <label htmlFor="pen-years" className="field-label">
              Years of contributions
            </label>
            <div className="input">
              <input id="pen-years" inputMode="numeric" value={years} onChange={(e) => setYears(e.target.value.replace(/[^0-9]/g, ""))} />
              <span className="unit unit-end">years</span>
            </div>
          </div>
        </>
      }
      result={
        <>
          <BigFigure
            kicker="Paid into your RSA"
            value={naira(p.totalMonthly)}
            suffix="a month"
            sub={`${naira(p.totalAnnual)} a year, ${naira(p.totalAnnual * y)} over ${y} years before investment returns`}
          />
          <LedgerTable
            className="mt-6"
            cols={["Monthly", "Yearly"]}
            rows={[
              { label: "Pensionable pay", sub: "Basic + housing + transport", values: [naira(bht), naira(bht * 12)] },
              { label: `Your contribution (${empRate || 0}%)`, sub: "Deducted from your pay", values: [naira(p.employee), naira(p.employee * 12)] },
              { label: `Employer contribution (${erRate || 0}%)`, sub: "Paid on top of your pay", values: [naira(p.employer), naira(p.employer * 12)] },
              { label: "Total into your RSA", values: [naira(p.totalMonthly), naira(p.totalAnnual)], total: true },
            ]}
          />
          <Facts
            items={[
              { label: "PAYE saved by your pension", value: `${naira(saving)}/mo` },
              { label: "Real cost to you", value: `${naira(p.employee - saving)}/mo` },
              { label: "Employer adds", value: `${naira(p.employer)}/mo` },
            ]}
          />
          <p className="mt-4 text-sm text-ink-2">
            Your contribution is deducted before PAYE, so part of it comes back to you as lower tax. Figures use the Nigeria Tax
            Act 2025 bands.
          </p>
          <ShareRow query={query} text={`${naira(p.totalMonthly)} a month goes into my pension (RSA).`} />
          <Disclaimer />
        </>
      }
    />
  );
}
