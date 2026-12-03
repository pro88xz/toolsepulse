"use client";

import { useMemo, useState } from "react";
import { sierraLeonePaye, SL_ALLOWANCE_THRESHOLD } from "@/lib/tax/sierraLeone";
import { formatTyped, leone, parseAmount, pct } from "@/lib/format";
import { BandTable, Disclaimer } from "./ui";
import { BigFigure, CalcGrid, Facts, LedgerTable, type LedgerRow } from "./ledger";
import { Check, MoneyInput, ShareRow, useInitialSearch, shareQuery } from "./calc-kit";

export default function SierraLeoneCalculator({ initialBasic = 5_000, linkable = true }: { initialBasic?: number; linkable?: boolean }) {
  const search = useInitialSearch();
  const q = linkable ? (search ?? "") : "";
  return <Calculator key={q} search={q} initialBasic={initialBasic} linkable={linkable && search !== null} />;
}

function Calculator({ search, initialBasic, linkable }: { search: string; initialBasic: number; linkable: boolean }) {
  const q = new URLSearchParams(search);
  const [basic, setBasic] = useState(formatTyped(q.get("basic") ?? String(initialBasic)));
  const [allowances, setAllowances] = useState(formatTyped(q.get("allow") ?? ""));
  const [other, setOther] = useState(formatTyped(q.get("other") ?? ""));
  const [nassit, setNassit] = useState(q.get("nassit") !== "off");

  const r = useMemo(
    () =>
      sierraLeonePaye({
        basicMonthly: parseAmount(basic),
        allowancesMonthly: parseAmount(allowances),
        otherTaxableMonthly: parseAmount(other),
        nassit,
      }),
    [basic, allowances, other, nassit],
  );

  const query = shareQuery(
    { basic: parseAmount(basic), allow: parseAmount(allowances), other: parseAmount(other), nassit: nassit ? undefined : "off" },
    linkable,
  );

  const rows: LedgerRow[] = [
    { label: "Basic salary", values: [leone(parseAmount(basic)), leone(parseAmount(basic) * 12)] },
    ...(parseAmount(allowances) > 0
      ? [
          {
            label: "Allowances",
            sub: `${leone(r.taxFreeAllowances)} of it is tax-free`,
            values: [leone(parseAmount(allowances)), leone(parseAmount(allowances) * 12)],
          },
        ]
      : []),
    ...(parseAmount(other) > 0 ? [{ label: "Bonus, overtime and other pay", values: [leone(parseAmount(other)), leone(parseAmount(other) * 12)] }] : []),
    ...(nassit ? [{ label: "NASSIT (5% of basic)", values: [leone(r.nassitEmployee), leone(r.nassitEmployee * 12)], out: true }] : []),
    { label: "PAYE income tax", values: [leone(r.payeMonthly), leone(r.payeMonthly * 12)], out: true },
    { label: "Take-home pay", values: [leone(r.netMonthly), leone(r.netMonthly * 12)], total: true },
  ];

  return (
    <CalcGrid
      form={
        <>
          <p className="kicker">Your monthly pay</p>
          <MoneyInput id="sl-basic" label="Basic salary per month" unit="NLe" large value={basic} onChange={setBasic} hint="NASSIT is charged on basic salary only." />
          <MoneyInput
            id="sl-allow"
            label="Allowances per month"
            unit="NLe"
            value={allowances}
            onChange={setAllowances}
            hint={`Transport, housing, cost of living, etc. The first ${leone(SL_ALLOWANCE_THRESHOLD)} a month is tax-free.`}
          />
          <MoneyInput
            id="sl-other"
            label="Bonus, overtime or other taxable pay this month"
            unit="NLe"
            value={other}
            onChange={setOther}
            hint="Taxed in full, with no tax-free amount."
          />
          <Check id="sl-nassit" checked={nassit} onChange={setNassit}>
            I pay NASSIT (5% of basic salary)
          </Check>
        </>
      }
      result={
        <>
          <BigFigure kicker="Take-home pay" value={leone(r.netMonthly)} suffix="a month" sub={`${leone(r.netMonthly * 12)} a year`} />
          <LedgerTable className="mt-6" cols={["Monthly", "Yearly"]} rows={rows} />
          <Facts
            items={[
              { label: "Chargeable income", value: leone(r.chargeableMonthly) },
              { label: "Effective rate", value: pct(r.effectiveRate) },
              { label: "Top band", value: pct(r.bands.marginalRate) },
            ]}
          />
          {nassit && r.nassitEmployer > 0 && (
            <p className="mt-4 text-sm text-ink-2">
              Your employer also pays {leone(r.nassitEmployer)} a month (10% of basic) to NASSIT. It is not taken from your pay.
            </p>
          )}
          <h3 className="kicker mb-3 mt-8">How the tax was worked out (monthly)</h3>
          <BandTable rows={r.bands.rows} country="sl" caption="Sierra Leone PAYE bands applied to chargeable income" />
          <ShareRow query={query} text={`My take-home pay in Sierra Leone: ${leone(r.netMonthly)} a month.`} />
          <Disclaimer />
        </>
      }
    />
  );
}
