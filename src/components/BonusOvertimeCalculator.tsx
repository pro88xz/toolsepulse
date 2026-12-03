"use client";

import { useMemo, useState } from "react";
import { ghanaBonusTax, ghanaOvertimeTax, GH_OVERTIME_INCOME_CAP } from "@/lib/tax/ghana";
import { cedi, formatTyped, parseAmount, pct } from "@/lib/format";
import { Disclaimer } from "./ui";
import { BigFigure, CalcGrid, Facts, LedgerTable } from "./ledger";
import { Check, MoneyInput, Segmented, ShareRow, useInitialSearch, shareQuery } from "./calc-kit";

type Mode = "bonus" | "overtime";

export default function BonusOvertimeCalculator() {
  const search = useInitialSearch();
  const q = search ?? "";
  return <Calculator key={q} search={q} linkable={search !== null} />;
}

function Calculator({ search, linkable }: { search: string; linkable: boolean }) {
  const q = new URLSearchParams(search);
  const [mode, setMode] = useState<Mode>(q.get("mode") === "overtime" ? "overtime" : "bonus");
  const [basic, setBasic] = useState(formatTyped(q.get("basic") ?? "5000"));
  const [allow, setAllow] = useState(formatTyped(q.get("allow") ?? ""));
  const [ssnit, setSsnit] = useState(q.get("ssnit") !== "off");
  const [bonus, setBonus] = useState(formatTyped(q.get("bonus") ?? "10000"));
  const [earlier, setEarlier] = useState(formatTyped(q.get("earlier") ?? ""));
  const [overtime, setOvertime] = useState(formatTyped(q.get("ot") ?? "600"));
  const [junior, setJunior] = useState(q.get("junior") === "1");

  const basicN = parseAmount(basic);
  const allowN = parseAmount(allow);
  const b = useMemo(
    () =>
      ghanaBonusTax({
        basicMonthly: basicN,
        allowancesMonthly: allowN,
        ssnit,
        schedule: "sep-2026",
        bonus: parseAmount(bonus),
        bonusPaidEarlierThisYear: parseAmount(earlier),
      }),
    [basicN, allowN, ssnit, bonus, earlier],
  );
  const o = useMemo(
    () =>
      ghanaOvertimeTax({
        basicMonthly: basicN,
        allowancesMonthly: allowN,
        ssnit,
        schedule: "sep-2026",
        overtime: parseAmount(overtime),
        juniorStaff: junior,
      }),
    [basicN, allowN, ssnit, overtime, junior],
  );

  const query = shareQuery(
    {
      mode: mode === "overtime" ? "overtime" : undefined,
      basic: parseAmount(basic),
      allow: parseAmount(allow),
      ssnit: ssnit ? undefined : "off",
      bonus: mode === "bonus" ? parseAmount(bonus) : undefined,
      earlier: mode === "bonus" ? parseAmount(earlier) : undefined,
      ot: mode === "overtime" ? parseAmount(overtime) : undefined,
      junior: mode === "overtime" && junior ? "1" : undefined,
    },
    linkable,
  );

  return (
    <CalcGrid
      form={
        <>
          <Segmented<Mode>
            label="What are you being paid?"
            value={mode}
            onChange={setMode}
            options={[
              { value: "bonus", label: "Bonus" },
              { value: "overtime", label: "Overtime" },
            ]}
          />
          <MoneyInput id="bo-basic" label="Basic salary per month" unit="GH₵" value={basic} onChange={setBasic} />
          <MoneyInput id="bo-allow" label="Allowances per month" unit="GH₵" value={allow} onChange={setAllow} />
          <Check id="bo-ssnit" checked={ssnit} onChange={setSsnit}>
            I pay SSNIT (5.5% of basic)
          </Check>
          {mode === "bonus" ? (
            <>
              <MoneyInput id="bo-bonus" label="Bonus amount" unit="GH₵" large value={bonus} onChange={setBonus} />
              <MoneyInput
                id="bo-earlier"
                label="Bonuses already paid earlier this year"
                unit="GH₵"
                value={earlier}
                onChange={setEarlier}
                hint="They use up the 15% allowance first."
              />
            </>
          ) : (
            <>
              <MoneyInput id="bo-ot" label="Overtime pay this month" unit="GH₵" large value={overtime} onChange={setOvertime} />
              <Check id="bo-junior" checked={junior} onChange={setJunior}>
                I am junior staff on my employer’s grading
              </Check>
            </>
          )}
        </>
      }
      result={
        mode === "bonus" ? (
          <>
            <BigFigure kicker="Bonus after tax" value={cedi(b.netBonus)} sub={`Tax on the bonus: ${cedi(b.totalTax)} (${pct(b.bonus > 0 ? b.totalTax / b.bonus : 0)})`} />
            <LedgerTable
              className="mt-6"
              cols={["Amount", "Tax"]}
              rows={[
                { label: "Taxed at 5%", sub: `Up to 15% of annual basic (${cedi(b.limit)} this year)`, values: [cedi(b.atConcession), cedi(b.finalTax)] },
                { label: "Taxed as normal pay", sub: "Added to this month’s PAYE", values: [cedi(b.excess), cedi(b.excessTax)] },
                { label: "Total", values: [cedi(b.bonus), cedi(b.totalTax)], total: true },
              ]}
            />
            <Facts
              items={[
                { label: "15% allowance this year", value: cedi(b.limit) },
                { label: "Bonus after tax", value: cedi(b.netBonus) },
                { label: "Share kept", value: pct(b.bonus > 0 ? b.netBonus / b.bonus : 0) },
              ]}
            />
            <ShareRow query={query} text={`My bonus after tax in Ghana: ${cedi(b.netBonus)}.`} />
            <Disclaimer />
          </>
        ) : (
          <>
            <BigFigure kicker="Overtime after tax" value={cedi(o.netOvertime)} sub={`Tax on the overtime: ${cedi(o.tax)}`} />
            {o.qualifies ? (
              <LedgerTable
                className="mt-6"
                cols={["Amount", "Tax"]}
                rows={[
                  { label: "Up to 50% of basic, at 5%", values: [cedi(o.lowPart), cedi(o.lowPart * 0.05)] },
                  { label: "Above 50% of basic, at 10%", values: [cedi(o.highPart), cedi(o.highPart * 0.1)] },
                  { label: "Total", values: [cedi(o.overtime), cedi(o.tax)], total: true },
                ]}
              />
            ) : (
              <div className="note mt-6">
                {junior
                  ? `Your yearly pay (${cedi(o.annualIncome)}) is above GH₵${GH_OVERTIME_INCOME_CAP.toLocaleString("en")}, so the junior staff overtime rates do not apply.`
                  : "The 5% and 10% overtime rates are only for qualifying junior staff."}{" "}
                Your overtime is taxed as normal pay: {cedi(o.tax)} extra PAYE this month.
              </div>
            )}
            <ShareRow query={query} text={`My overtime after tax in Ghana: ${cedi(o.netOvertime)}.`} />
            <Disclaimer />
          </>
        )
      }
    />
  );
}
