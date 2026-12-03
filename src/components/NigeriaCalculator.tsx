"use client";

import { useMemo, useState } from "react";
import { nigeriaPaye2025, nigeriaPaye2026, NG_RENT_RELIEF_CAP, type NigeriaInput } from "@/lib/tax/nigeria";
import { formatTyped, naira, parseAmount, pct } from "@/lib/format";
import { BandTable, Disclaimer } from "./ui";
import { Check, MoneyInput, Segmented, ShareRow, useInitialSearch, shareQuery } from "./calc-kit";

type Period = "month" | "year";

interface Props {
  /** Starting gross pay per month. */
  initialMonthly?: number;
  /** Read the starting values from, and write them back to, the address bar. */
  linkable?: boolean;
}

export default function NigeriaCalculator({ initialMonthly = 300_000, linkable = true }: Props) {
  const search = useInitialSearch();
  const q = linkable ? (search ?? "") : "";
  return <Calculator key={q} search={q} initialMonthly={initialMonthly} linkable={linkable && search !== null} />;
}

function Calculator({ search, initialMonthly, linkable }: { search: string; initialMonthly: number; linkable: boolean }) {
  const q = new URLSearchParams(search);
  const start = (key: string, fallback = "") => formatTyped(q.get(key) ?? fallback);

  const [period, setPeriod] = useState<Period>(q.get("per") === "year" ? "year" : "month");
  const [gross, setGross] = useState(start("gross", String(initialMonthly)));
  const [pension, setPension] = useState(q.get("pension") !== "off");
  const [rent, setRent] = useState(start("rent"));
  const [pensionable, setPensionable] = useState(start("pb"));
  const [nhfBasic, setNhfBasic] = useState(start("nhf"));
  const [health, setHealth] = useState(start("nhia"));
  const [life, setLife] = useState(start("life"));
  const [mortgage, setMortgage] = useState(start("mort"));

  const k = period === "month" ? 12 : 1;

  const input: NigeriaInput = useMemo(
    () => ({
      grossAnnual: parseAmount(gross) * k,
      pension,
      pensionableAnnual: parseAmount(pensionable) > 0 ? parseAmount(pensionable) * k : undefined,
      nhfBasicAnnual: parseAmount(nhfBasic) * k,
      healthInsuranceAnnual: parseAmount(health) * k,
      lifeInsuranceAnnual: parseAmount(life),
      mortgageInterestAnnual: parseAmount(mortgage),
      rentAnnual: parseAmount(rent),
    }),
    [gross, k, pension, pensionable, nhfBasic, health, life, mortgage, rent],
  );

  const now = useMemo(() => nigeriaPaye2026(input), [input]);
  const before = useMemo(() => nigeriaPaye2025(input), [input]);

  const query = shareQuery(
    {
      gross: parseAmount(gross),
      per: period === "year" ? "year" : undefined,
      pension: pension ? undefined : "off",
      rent: parseAmount(rent),
      pb: parseAmount(pensionable),
      nhf: parseAmount(nhfBasic),
      nhia: parseAmount(health),
      life: parseAmount(life),
      mort: parseAmount(mortgage),
    },
    linkable,
  );

  const per = period === "month" ? "a month" : "a year";
  const unitLabel = period === "month" ? "per month" : "per year";
  const m = (annual: number) => annual / 12;
  const diffMonthly = m(before.taxAnnual - now.taxAnnual);
  const hasPay = now.grossAnnual > 0;

  const lines = [
    { label: "Gross pay", monthly: m(now.grossAnnual), yearly: now.grossAnnual, out: false },
    ...now.payrollDeductions.map((l) => ({ label: l.label, monthly: m(l.amount), yearly: l.amount, out: true })),
    { label: "PAYE income tax", monthly: m(now.taxAnnual), yearly: now.taxAnnual, out: true },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <form className="panel space-y-5 p-5 sm:p-6" onSubmit={(e) => e.preventDefault()} aria-label="Your pay">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="kicker">Your pay</p>
          <Segmented<Period>
            label="Pay period"
            value={period}
            onChange={setPeriod}
            options={[
              { value: "month", label: "Monthly" },
              { value: "year", label: "Yearly" },
            ]}
          />
        </div>

        <MoneyInput
          id="ng-gross"
          label={`Gross salary ${unitLabel}`}
          unit="₦"
          large
          value={gross}
          onChange={setGross}
          hint="Basic salary plus all cash allowances, before any deduction."
        />

        <Check id="ng-pension" checked={pension} onChange={setPension}>
          I contribute 8% to a pension (RSA)
        </Check>

        <MoneyInput
          id="ng-rent"
          label="Rent you pay for your home, per year"
          unit="₦"
          value={rent}
          onChange={setRent}
          hint={`Rent relief: 20% of rent, up to ${naira(NG_RENT_RELIEF_CAP)}. Keep your tenancy agreement or receipts.`}
        />

        <details className="more">
          <summary>More deductions</summary>
          <div className="space-y-5 pb-1 pt-3">
            <MoneyInput
              id="ng-pb"
              label={`Basic + housing + transport ${unitLabel}`}
              unit="₦"
              value={pensionable}
              onChange={setPensionable}
              hint="The 8% pension is charged on these three. Leave empty to use your gross salary."
            />
            <MoneyInput
              id="ng-nhf"
              label={`Basic salary for National Housing Fund ${unitLabel}`}
              unit="₦"
              value={nhfBasic}
              onChange={setNhfBasic}
              hint="Only if your employer deducts NHF (2.5% of basic). Leave empty otherwise."
            />
            <MoneyInput
              id="ng-nhia"
              label={`Health insurance (NHIA) you pay ${unitLabel}`}
              unit="₦"
              value={health}
              onChange={setHealth}
            />
            <MoneyInput id="ng-life" label="Life insurance premiums, per year" unit="₦" value={life} onChange={setLife} />
            <MoneyInput
              id="ng-mort"
              label="Mortgage interest on the home you live in, per year"
              unit="₦"
              value={mortgage}
              onChange={setMortgage}
            />
          </div>
        </details>
      </form>

      <section className="panel p-5 sm:p-6" aria-live="polite" aria-label="Result">
        <p className="kicker">Take-home pay · 2026 rules</p>
        <p className="figure mt-3 text-[2.6rem] sm:text-6xl">
          {naira(period === "month" ? m(now.netAnnual) : now.netAnnual)}
          <span className="ml-2 font-sans text-base font-normal tracking-normal text-ink-3">{per}</span>
        </p>
        <p className="mt-2 text-sm text-ink-2">
          {period === "month" ? `${naira(now.netAnnual)} a year` : `${naira(m(now.netAnnual))} a month`}
        </p>

        <div className="scroll-x mt-6">
        <table className="ledger text-[0.92rem] sm:text-base">
          <thead>
            <tr>
              <th scope="col"><span className="sr-only">Item</span></th>
              <th scope="col" className="amt kicker">
                Monthly
              </th>
              <th scope="col" className="amt kicker">
                Yearly
              </th>
            </tr>
          </thead>
          <tbody>
            {lines.map((l) => (
              <tr key={l.label}>
                <th scope="row">{l.label}</th>
                <td className={`amt ${l.out ? "out" : ""}`}>
                  {l.out ? "−" : ""}
                  {naira(l.monthly)}
                </td>
                <td className={`amt ${l.out ? "out" : ""}`}>
                  {l.out ? "−" : ""}
                  {naira(l.yearly)}
                </td>
              </tr>
            ))}
            <tr className="total">
              <th scope="row">Take-home pay</th>
              <td className="amt">{naira(m(now.netAnnual))}</td>
              <td className="amt">{naira(now.netAnnual)}</td>
            </tr>
          </tbody>
        </table>
        </div>

        <dl className="mt-5 grid grid-cols-2 gap-3 border-b border-rule pb-5 text-sm sm:grid-cols-3">
          <div className="col-span-2 sm:col-span-1">
            <dt className="text-ink-3">Taxable income</dt>
            <dd className="mt-1 font-semibold">{naira(now.taxableAnnual)}/yr</dd>
          </div>
          <div>
            <dt className="text-ink-3">Effective rate</dt>
            <dd className="mt-1 font-semibold">{pct(now.effectiveRate)}</dd>
          </div>
          <div>
            <dt className="text-ink-3">Top band</dt>
            <dd className="mt-1 font-semibold">{pct(now.bands.marginalRate)}</dd>
          </div>
        </dl>

        {hasPay && (
          <div className="note mt-5">
            {now.minimumWageExempt ? (
              <>Pay at or below the national minimum wage (₦70,000 a month) is exempt from PAYE.</>
            ) : Math.round(diffMonthly) === 0 ? (
              <>You pay about the same PAYE as under the 2025 rules.</>
            ) : (
              <>
                You pay <strong>{naira(Math.abs(diffMonthly))} {diffMonthly > 0 ? "less" : "more"}</strong> PAYE a month than
                under the 2025 rules ({naira(m(before.taxAnnual))} a month then, {naira(m(now.taxAnnual))} now).
              </>
            )}
          </div>
        )}

        {now.reliefs.length > 0 && (
          <p className="mt-4 text-sm text-ink-2">
            Reliefs applied:{" "}
            {now.reliefs.map((r, i) => (
              <span key={r.label}>
                {i > 0 && ", "}
                {r.label.toLowerCase()} {naira(r.amount)}
              </span>
            ))}
            . These lower your taxable income but are not taken from your pay.
          </p>
        )}

        <h3 className="kicker mt-8 mb-3">How the tax was worked out (yearly)</h3>
        <BandTable rows={now.bands.rows} country="ng" caption="Nigeria Tax Act 2025 bands applied to your taxable income" />

        <ShareRow query={query} text={`My take-home pay under Nigeria's 2026 tax rules: ${naira(m(now.netAnnual))} a month.`} />
        <Disclaimer />
      </section>
    </div>
  );
}
