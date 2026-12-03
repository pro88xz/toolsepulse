"use client";

import { useMemo, useState } from "react";
import { solveGross } from "@/lib/tax/grossup";
import { nigeriaPaye2026 } from "@/lib/tax/nigeria";
import { ghanaPaye } from "@/lib/tax/ghana";
import { sierraLeonePaye } from "@/lib/tax/sierraLeone";
import { kenyaPaye } from "@/lib/tax/kenya";
import { formatTyped, money, parseAmount, pct, type Country } from "@/lib/format";
import { Disclaimer } from "./ui";
import { BigFigure, CalcGrid, Facts, LedgerTable, type LedgerRow } from "./ledger";
import { Check, MoneyInput, ShareRow, useInitialSearch, shareQuery } from "./calc-kit";

type Supported = Extract<Country, "ng" | "gh" | "sl" | "ke">;

const CONFIG: Record<Supported, { unit: string; contribution: string; start: string; assumption: string }> = {
  ng: {
    unit: "₦",
    contribution: "I contribute 8% to a pension (RSA)",
    start: "250000",
    assumption: "Pension is taken as 8% of the whole gross. Rent relief and other reliefs are not included.",
  },
  gh: {
    unit: "GH₵",
    contribution: "I pay SSNIT (5.5% of basic salary)",
    start: "4000",
    assumption: "The whole gross is treated as basic salary, with the PAYE bands in force from 1 September 2026.",
  },
  ke: {
    unit: "KES",
    contribution: "NSSF is deducted (Tier I and Tier II)",
    start: "70000",
    assumption: "SHIF (2.75%) and the housing levy (1.5%) always apply. Personal relief of KES 2,400 is included.",
  },
  sl: {
    unit: "NLe",
    contribution: "I pay NASSIT (5% of basic salary)",
    start: "3000",
    assumption: "The whole gross is treated as basic salary, with no allowances.",
  },
};

function breakdown(country: Supported, gross: number, contrib: boolean) {
  if (country === "ng") {
    const r = nigeriaPaye2026({ grossAnnual: gross * 12, pension: contrib });
    const pension = (r.payrollDeductions[0]?.amount ?? 0) / 12;
    return { net: r.netAnnual / 12, tax: r.taxAnnual / 12, contribution: pension, contributionLabel: "Pension (8%)", taxLabel: "PAYE", rate: r.effectiveRate };
  }
  if (country === "gh") {
    const r = ghanaPaye({ basicMonthly: gross, ssnit: contrib, schedule: "sep-2026" });
    return { net: r.netMonthly, tax: r.payeMonthly, contribution: r.ssnitEmployee, contributionLabel: "SSNIT (5.5%)", taxLabel: "PAYE", rate: r.effectiveRate };
  }
  if (country === "ke") {
    const r = kenyaPaye({ grossMonthly: gross, nssf: contrib });
    return { net: r.netMonthly, tax: r.payeMonthly, contribution: r.nssf + r.shif + r.housingLevy, contributionLabel: contrib ? "NSSF, SHIF and housing levy" : "SHIF and housing levy", taxLabel: "PAYE", rate: r.effectiveRate };
  }
  const r = sierraLeonePaye({ basicMonthly: gross, nassit: contrib });
  return { net: r.netMonthly, tax: r.payeMonthly, contribution: r.nassitEmployee, contributionLabel: "NASSIT (5%)", taxLabel: "PAYE", rate: r.effectiveRate };
}

export default function NetToGrossCalculator({ country }: { country: Supported }) {
  const search = useInitialSearch();
  const q = search ?? "";
  return <Calculator key={q} search={q} country={country} linkable={search !== null} />;
}

function Calculator({ search, country, linkable }: { search: string; country: Supported; linkable: boolean }) {
  const cfg = CONFIG[country];
  const q = new URLSearchParams(search);
  const [net, setNet] = useState(formatTyped(q.get("net") ?? cfg.start));
  const [contrib, setContrib] = useState(q.get("contrib") !== "off");

  const target = parseAmount(net);
  const gross = useMemo(() => solveGross(target, (g) => breakdown(country, g, contrib).net), [target, country, contrib]);
  const b = breakdown(country, gross, contrib);
  const fmt = (v: number) => money(country, v);

  const query = shareQuery({ net: target, contrib: contrib ? undefined : "off" }, linkable);

  const rows: LedgerRow[] = [
    { label: "Gross salary", values: [fmt(gross), fmt(gross * 12)] },
    ...(contrib || country === "ke" ? [{ label: b.contributionLabel, values: [fmt(b.contribution), fmt(b.contribution * 12)], out: true }] : []),
    { label: b.taxLabel, values: [fmt(b.tax), fmt(b.tax * 12)], out: true },
    { label: "Take-home pay", values: [fmt(b.net), fmt(b.net * 12)], total: true },
  ];

  return (
    <CalcGrid
      form={
        <>
          <p className="kicker">What you want to receive</p>
          <MoneyInput
            id={`${country}-n2g-net`}
            label="Take-home pay you want, per month"
            unit={cfg.unit}
            large
            value={net}
            onChange={setNet}
            hint="The amount that should land in your account each month."
          />
          <Check id={`${country}-n2g-contrib`} checked={contrib} onChange={setContrib}>
            {cfg.contribution}
          </Check>
          <p className="text-xs text-ink-3">{cfg.assumption}</p>
        </>
      }
      result={
        <>
          <BigFigure kicker="Gross salary to ask for" value={fmt(gross)} suffix="a month" sub={`${fmt(gross * 12)} a year`} />
          <LedgerTable className="mt-6" cols={["Monthly", "Yearly"]} rows={rows} />
          <Facts
            items={[
              { label: "Tax and deductions", value: fmt(gross - b.net) },
              { label: "Effective tax rate", value: pct(b.rate) },
              { label: "Gross ÷ take-home", value: b.net > 0 ? `${(gross / b.net).toFixed(3)}×` : "—" },
            ]}
          />
          <ShareRow query={query} text={`To take home ${fmt(target)} a month I need a gross salary of ${fmt(gross)}.`} />
          <Disclaimer />
        </>
      }
    />
  );
}
