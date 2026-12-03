"use client";

import { useMemo, useState } from "react";
import { ghanaPaye, GH_SCHEDULES, type GhanaSchedule } from "@/lib/tax/ghana";
import { cedi, formatTyped, parseAmount, pct } from "@/lib/format";
import { BandTable, Disclaimer } from "./ui";
import { Check, MoneyInput, Segmented, ShareRow, useInitialSearch, shareQuery } from "./calc-kit";

interface Props {
  /** Starting basic salary per month. */
  initialBasic?: number;
  linkable?: boolean;
}

export default function GhanaCalculator({ initialBasic = 5_000, linkable = true }: Props) {
  const search = useInitialSearch();
  const q = linkable ? (search ?? "") : "";
  return <Calculator key={q} search={q} initialBasic={initialBasic} linkable={linkable && search !== null} />;
}

function Calculator({ search, initialBasic, linkable }: { search: string; initialBasic: number; linkable: boolean }) {
  const q = new URLSearchParams(search);
  const [basic, setBasic] = useState(formatTyped(q.get("basic") ?? String(initialBasic)));
  const [allowances, setAllowances] = useState(formatTyped(q.get("allow") ?? ""));
  const [ssnit, setSsnit] = useState(q.get("ssnit") !== "off");
  const [schedule, setSchedule] = useState<GhanaSchedule>(q.get("rates") === "jan-2026" ? "jan-2026" : "sep-2026");

  const base = useMemo(
    () => ({ basicMonthly: parseAmount(basic), allowancesMonthly: parseAmount(allowances), ssnit }),
    [basic, allowances, ssnit],
  );
  const r = useMemo(() => ghanaPaye({ ...base, schedule }), [base, schedule]);
  const other = useMemo(
    () => ghanaPaye({ ...base, schedule: schedule === "sep-2026" ? "jan-2026" : "sep-2026" }),
    [base, schedule],
  );

  const query = shareQuery(
    {
      basic: parseAmount(basic),
      allow: parseAmount(allowances),
      ssnit: ssnit ? undefined : "off",
      rates: schedule === "jan-2026" ? "jan-2026" : undefined,
    },
    linkable,
  );

  const sepVsJan = schedule === "sep-2026" ? other.payeMonthly - r.payeMonthly : r.payeMonthly - other.payeMonthly;
  // sepVsJan > 0 means the September 2026 schedule charges less.
  const sepPaye = schedule === "sep-2026" ? r.payeMonthly : other.payeMonthly;
  const janPaye = schedule === "sep-2026" ? other.payeMonthly : r.payeMonthly;

  const lines = [
    { label: "Basic salary", amount: parseAmount(basic), out: false },
    ...(parseAmount(allowances) > 0 ? [{ label: "Allowances", amount: parseAmount(allowances), out: false }] : []),
    ...(ssnit ? [{ label: "SSNIT (5.5% of basic)", amount: r.ssnitEmployee, out: true }] : []),
    { label: "PAYE income tax", amount: r.payeMonthly, out: true },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <form className="panel space-y-5 p-5 sm:p-6" onSubmit={(e) => e.preventDefault()} aria-label="Your pay">
        <p className="kicker">Your monthly pay</p>
        <MoneyInput
          id="gh-basic"
          label="Basic salary per month"
          unit="GH₵"
          large
          value={basic}
          onChange={setBasic}
          hint="SSNIT is charged on basic salary only."
        />
        <MoneyInput
          id="gh-allow"
          label="Taxable allowances per month"
          unit="GH₵"
          value={allowances}
          onChange={setAllowances}
          hint="Transport, housing, fuel and other cash allowances on your payslip."
        />
        <Check id="gh-ssnit" checked={ssnit} onChange={setSsnit}>
          I pay SSNIT (5.5% of basic salary)
        </Check>
        <div>
          <p className="field-label">Tax rates</p>
          <Segmented<GhanaSchedule>
            label="Tax rates"
            value={schedule}
            onChange={setSchedule}
            options={[
              { value: "sep-2026", label: "From Sept 2026" },
              { value: "jan-2026", label: "Jan–Aug 2026" },
            ]}
          />
          <span className="field-hint">{GH_SCHEDULES[schedule].label}</span>
        </div>
      </form>

      <section className="panel p-5 sm:p-6" aria-live="polite" aria-label="Result">
        <p className="kicker">Take-home pay · {GH_SCHEDULES[schedule].short}</p>
        <p className="figure mt-3 text-[2.6rem] sm:text-6xl">
          {cedi(r.netMonthly)}
          <span className="ml-2 font-sans text-base font-normal tracking-normal text-ink-3">a month</span>
        </p>
        <p className="mt-2 text-sm text-ink-2">{cedi(r.netMonthly * 12)} a year</p>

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
                  {cedi(l.amount)}
                </td>
                <td className={`amt ${l.out ? "out" : ""}`}>
                  {l.out ? "−" : ""}
                  {cedi(l.amount * 12)}
                </td>
              </tr>
            ))}
            <tr className="total">
              <th scope="row">Take-home pay</th>
              <td className="amt">{cedi(r.netMonthly)}</td>
              <td className="amt">{cedi(r.netMonthly * 12)}</td>
            </tr>
          </tbody>
        </table>
        </div>

        <dl className="mt-5 grid grid-cols-2 gap-3 border-b border-rule pb-5 text-sm sm:grid-cols-3">
          <div className="col-span-2 sm:col-span-1">
            <dt className="text-ink-3">Chargeable income</dt>
            <dd className="mt-1 font-semibold">{cedi(r.chargeableMonthly)}</dd>
          </div>
          <div>
            <dt className="text-ink-3">Effective rate</dt>
            <dd className="mt-1 font-semibold">{pct(r.effectiveRate)}</dd>
          </div>
          <div>
            <dt className="text-ink-3">Top band</dt>
            <dd className="mt-1 font-semibold">{pct(r.bands.marginalRate)}</dd>
          </div>
        </dl>

        {r.grossMonthly > 0 && (
          <div className="note mt-5">
            {Math.abs(sepVsJan) < 0.005 ? (
              <>Your PAYE is the same under the September 2026 and January–August 2026 rates.</>
            ) : (
              <>
                From September 2026 you pay <strong>{cedi(Math.abs(sepVsJan))} {sepVsJan > 0 ? "less" : "more"}</strong> PAYE
                a month ({cedi(sepPaye)} now, {cedi(janPaye)} under the January–August rates).
              </>
            )}
          </div>
        )}

        {ssnit && r.ssnitEmployer > 0 && (
          <p className="mt-4 text-sm text-ink-2">
            Your employer also pays {cedi(r.ssnitEmployer)} a month (13% of basic) into SSNIT Tier 1 and your Tier 2 pension. It
            is not taken from your pay.
          </p>
        )}

        <h3 className="kicker mt-8 mb-3">How the tax was worked out (monthly)</h3>
        <BandTable rows={r.bands.rows} country="gh" caption="Ghana PAYE bands applied to your chargeable income" />

        <ShareRow query={query} text={`My take-home pay under Ghana's ${GH_SCHEDULES[schedule].short}: ${cedi(r.netMonthly)} a month.`} />
        <Disclaimer />
      </section>
    </div>
  );
}
