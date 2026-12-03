"use client";

import { useMemo, useState } from "react";
import { kenyaPaye, KE_PERSONAL_RELIEF } from "@/lib/tax/kenya";
import { formatTyped, kes, parseAmount, pct } from "@/lib/format";
import { BandTable, Disclaimer } from "./ui";
import { BigFigure, CalcGrid, Facts, LedgerTable } from "./ledger";
import { Check, MoneyInput, ShareRow, shareQuery, useInitialSearch } from "./calc-kit";

export default function KenyaCalculator({ initialGross = 100_000, linkable = true }: { initialGross?: number; linkable?: boolean }) {
  const search = useInitialSearch();
  const q = linkable ? (search ?? "") : "";
  return <Calculator key={q} search={q} initialGross={initialGross} linkable={linkable && search !== null} />;
}

function Calculator({ search, initialGross, linkable }: { search: string; initialGross: number; linkable: boolean }) {
  const q = new URLSearchParams(search);
  const [gross, setGross] = useState(formatTyped(q.get("gross") ?? String(initialGross)));
  const [nssf, setNssf] = useState(q.get("nssf") !== "off");
  const r = useMemo(() => kenyaPaye({ grossMonthly: parseAmount(gross), nssf }), [gross, nssf]);
  const query = shareQuery({ gross: parseAmount(gross), nssf: nssf ? undefined : "off" }, linkable);

  return (
    <CalcGrid
      form={
        <>
          <p className="kicker">Your monthly pay</p>
          <MoneyInput
            id="ke-gross"
            label="Gross salary per month"
            unit="KES"
            large
            value={gross}
            onChange={setGross}
            hint="Basic pay plus all cash allowances, before any deduction."
          />
          <Check id="ke-nssf" checked={nssf} onChange={setNssf}>
            NSSF is deducted (Tier I and Tier II)
          </Check>
          <p className="text-xs text-ink-3">
            NSSF, SHIF and the housing levy all come off before PAYE. Personal relief of KES {KE_PERSONAL_RELIEF.toLocaleString("en")} a
            month is then taken off the tax.
          </p>
        </>
      }
      result={
        <>
          <BigFigure kicker="Take-home pay" value={kes(r.netMonthly)} suffix="a month" sub={`${kes(r.netMonthly * 12)} a year`} />
          <LedgerTable
            className="mt-6"
            cols={["Monthly", "Yearly"]}
            rows={[
              { label: "Gross salary", values: [kes(r.grossMonthly), kes(r.grossMonthly * 12)] },
              ...(nssf
                ? [{ label: "NSSF (6%)", sub: `Tier I ${kes(r.nssfTier1)} · Tier II ${kes(r.nssfTier2)}`, values: [kes(r.nssf), kes(r.nssf * 12)], out: true }]
                : []),
              { label: "SHIF (2.75%)", values: [kes(r.shif), kes(r.shif * 12)], out: true },
              { label: "Housing levy (1.5%)", values: [kes(r.housingLevy), kes(r.housingLevy * 12)], out: true },
              {
                label: "PAYE",
                sub: `${kes(r.taxBeforeRelief)} less ${kes(r.relief)} personal relief`,
                values: [kes(r.payeMonthly), kes(r.payeMonthly * 12)],
                out: true,
              },
              { label: "Take-home pay", values: [kes(r.netMonthly), kes(r.netMonthly * 12)], total: true },
            ]}
          />
          <Facts
            items={[
              { label: "Taxable pay", value: kes(r.taxableMonthly) },
              { label: "PAYE rate on gross", value: pct(r.effectiveRate) },
              { label: "Top band", value: pct(r.bands.marginalRate) },
            ]}
          />
          <p className="mt-4 text-sm text-ink-2">
            Your employer also pays {kes(r.employerNssf)} NSSF and {kes(r.employerHousingLevy)} housing levy a month on top of your
            salary.
          </p>
          <h3 className="kicker mb-3 mt-8">How PAYE was worked out (monthly, before relief)</h3>
          <BandTable rows={r.bands.rows} country="ke" caption="KRA monthly PAYE bands applied to taxable pay" />
          <ShareRow query={query} text={`My take-home pay in Kenya: ${kes(r.netMonthly)} a month.`} />
          <Disclaimer />
        </>
      }
    />
  );
}
