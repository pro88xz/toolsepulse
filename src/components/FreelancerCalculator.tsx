"use client";

import { useMemo, useState } from "react";
import { nigeriaSelfEmployed, NG_RENT_RELIEF_CAP } from "@/lib/tax/nigeria";
import { formatTyped, naira, parseAmount, pct } from "@/lib/format";
import { BandTable, Disclaimer } from "./ui";
import { BigFigure, CalcGrid, Facts, LedgerTable } from "./ledger";
import { MoneyInput, Segmented, ShareRow, useInitialSearch, shareQuery } from "./calc-kit";

type Period = "month" | "year";
type Cur = "NGN" | "USD";

export default function FreelancerCalculator() {
  const search = useInitialSearch();
  const q = search ?? "";
  return <Calculator key={q} search={q} linkable={search !== null} />;
}

function Calculator({ search, linkable }: { search: string; linkable: boolean }) {
  const q = new URLSearchParams(search);
  const start = (k: string, d = "") => formatTyped(q.get(k) ?? d);
  const [period, setPeriod] = useState<Period>(q.get("per") === "month" ? "month" : "year");
  const [cur, setCur] = useState<Cur>(q.get("cur") === "USD" ? "USD" : "NGN");
  const [fx, setFx] = useState(start("fx"));
  const [income, setIncome] = useState(start("income", "6000000"));
  const [expenses, setExpenses] = useState(start("exp"));
  const [rent, setRent] = useState(start("rent"));
  const [pension, setPension] = useState(start("pen"));
  const [nhf, setNhf] = useState(start("nhf"));
  const [health, setHealth] = useState(start("nhia"));
  const [life, setLife] = useState(start("life"));
  const [mortgage, setMortgage] = useState(start("mort"));

  const k = period === "month" ? 12 : 1;
  const rate = cur === "USD" ? parseAmount(fx) : 1;

  const r = useMemo(
    () =>
      nigeriaSelfEmployed({
        incomeAnnual: parseAmount(income) * k * rate,
        expensesAnnual: parseAmount(expenses) * k * rate,
        rentAnnual: parseAmount(rent),
        pensionAnnual: parseAmount(pension),
        nhfAnnual: parseAmount(nhf),
        healthInsuranceAnnual: parseAmount(health),
        lifeInsuranceAnnual: parseAmount(life),
        mortgageInterestAnnual: parseAmount(mortgage),
      }),
    [income, expenses, k, rate, rent, pension, nhf, health, life, mortgage],
  );

  const query = shareQuery(
    {
      income: parseAmount(income),
      exp: parseAmount(expenses),
      per: period === "month" ? "month" : undefined,
      cur: cur === "USD" ? "USD" : undefined,
      fx: cur === "USD" ? parseAmount(fx) : undefined,
      rent: parseAmount(rent),
      pen: parseAmount(pension),
      nhf: parseAmount(nhf),
      nhia: parseAmount(health),
      life: parseAmount(life),
      mort: parseAmount(mortgage),
    },
    linkable,
  );

  const unit = cur === "USD" ? "US$" : "₦";
  const per = period === "month" ? "per month" : "per year";
  const needsRate = cur === "USD" && rate <= 0;

  return (
    <CalcGrid
      form={
        <>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Segmented<Period>
              label="Period"
              value={period}
              onChange={setPeriod}
              options={[
                { value: "year", label: "Yearly" },
                { value: "month", label: "Monthly" },
              ]}
            />
            <Segmented<Cur>
              label="Currency you are paid in"
              value={cur}
              onChange={setCur}
              options={[
                { value: "NGN", label: "Naira" },
                { value: "USD", label: "US dollars" },
              ]}
            />
          </div>
          {cur === "USD" && (
            <MoneyInput
              id="fl-fx"
              label="Exchange rate (naira per US$1)"
              unit="₦"
              value={fx}
              onChange={setFx}
              hint="Use the rate you actually converted at, or the official rate on the day you were paid."
            />
          )}
          <MoneyInput
            id="fl-income"
            label={`Income from your work ${per}`}
            unit={unit}
            large
            value={income}
            onChange={setIncome}
            hint="Everything clients paid you: freelance fees, contracts, sales."
          />
          <MoneyInput
            id="fl-exp"
            label={`Business expenses ${per}`}
            unit={unit}
            value={expenses}
            onChange={setExpenses}
            hint="Costs you had only to do the work: internet, data, equipment repairs, software, workspace, platform fees."
          />
          <MoneyInput
            id="fl-rent"
            label="Rent for your home, per year"
            unit="₦"
            value={rent}
            onChange={setRent}
            hint={`Rent relief: 20% of rent, up to ${naira(NG_RENT_RELIEF_CAP)}. Keep the tenancy agreement or receipts.`}
          />
          <details className="more">
            <summary>Pension, insurance and other reliefs (yearly, ₦)</summary>
            <div className="space-y-5 pb-1 pt-3">
              <MoneyInput id="fl-pen" label="Pension contributions you made" unit="₦" value={pension} onChange={setPension} hint="For example into a personal or micro-pension RSA." />
              <MoneyInput id="fl-nhf" label="National Housing Fund contributions" unit="₦" value={nhf} onChange={setNhf} />
              <MoneyInput id="fl-nhia" label="Health insurance (NHIA) contributions" unit="₦" value={health} onChange={setHealth} />
              <MoneyInput id="fl-life" label="Life insurance premiums" unit="₦" value={life} onChange={setLife} />
              <MoneyInput id="fl-mort" label="Mortgage interest on the home you live in" unit="₦" value={mortgage} onChange={setMortgage} />
            </div>
          </details>
        </>
      }
      result={
        needsRate ? (
          <p className="text-ink-2">Enter the exchange rate to see your tax in naira.</p>
        ) : (
          <>
            <BigFigure
              kicker="Tax to set aside · 2026 rules"
              value={naira(r.taxAnnual / 12)}
              suffix="a month"
              sub={`${naira(r.taxAnnual)} for the year, due with your return by 31 March of the following year.`}
            />
            <LedgerTable
              className="mt-6"
              cols={["Yearly"]}
              rows={[
                { label: "Income", values: [naira(r.incomeAnnual)] },
                { label: "Business expenses", values: [naira(r.expensesAnnual)], out: true },
                { label: "Profit", values: [naira(r.profitAnnual)], total: true },
                ...r.reliefs.map((l) => ({ label: l.label, sub: l.note, values: [naira(l.amount)], out: true })),
                { label: "Taxable income", values: [naira(r.taxableAnnual)] },
                { label: "Income tax", values: [naira(r.taxAnnual)], out: true },
                { label: "Profit after tax", values: [naira(r.afterTaxAnnual)], total: true },
              ]}
            />
            <Facts
              items={[
                { label: "Tax on profit", value: pct(r.effectiveRate) },
                { label: "Top band", value: pct(r.bands.marginalRate) },
                { label: "After tax, a month", value: naira(r.afterTaxAnnual / 12) },
              ]}
            />
            <div className="note mt-5">
              No employer deducts this for you. Put {naira(r.taxAnnual / 12)} aside each month, and file your return with the tax
              authority of the state you live in.
            </div>
            <h3 className="kicker mb-3 mt-8">How the tax was worked out (yearly)</h3>
            <BandTable rows={r.bands.rows} country="ng" caption="Nigeria Tax Act 2025 bands applied to taxable profit" />
            <ShareRow query={query} text={`My 2026 tax as a freelancer in Nigeria: ${naira(r.taxAnnual)} for the year.`} />
            <Disclaimer />
          </>
        )
      }
    />
  );
}
