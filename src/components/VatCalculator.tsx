"use client";

import { useMemo, useState } from "react";
import { ghanaVat2025, ghanaVat2026, nigeriaVat, type VatMode } from "@/lib/tax/vat";
import { formatTyped, money, parseAmount, pct, type Country } from "@/lib/format";
import { MoneyInput, Segmented, ShareRow, useInitialSearch, shareQuery } from "./calc-kit";

export default function VatCalculator({ country }: { country: Country }) {
  const search = useInitialSearch();
  return <Calculator key={search ?? ""} search={search ?? ""} country={country} linkable={search !== null} />;
}

function Calculator({ search, country, linkable }: { search: string; country: Country; linkable: boolean }) {
  const q = new URLSearchParams(search);
  const [mode, setMode] = useState<VatMode>(q.get("mode") === "remove" ? "remove" : "add");
  const [amount, setAmount] = useState(formatTyped(q.get("amount") ?? (country === "ng" ? "100000" : "1000")));

  const value = parseAmount(amount);
  const r = useMemo(() => (country === "ng" ? nigeriaVat(value, mode) : ghanaVat2026(value, mode)), [country, value, mode]);
  const old = useMemo(() => (country === "gh" ? ghanaVat2025(r.net, "add") : undefined), [country, r.net]);

  const query = shareQuery({ amount: value, mode: mode === "remove" ? "remove" : undefined }, linkable);

  const fmt = (n: number) => money(country, n);
  const unit = country === "ng" ? "₦" : "GH₵";
  const rateLabel = pct(r.totalRate);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <form className="panel space-y-5 p-5 sm:p-6" onSubmit={(e) => e.preventDefault()} aria-label="Amount">
        <div>
          <p className="field-label">What do you want to do?</p>
          <Segmented<VatMode>
            label="Mode"
            value={mode}
            onChange={setMode}
            options={[
              { value: "add", label: `Add ${rateLabel}` },
              { value: "remove", label: `Remove ${rateLabel}` },
            ]}
          />
        </div>
        <MoneyInput
          id={`${country}-vat-amount`}
          label={mode === "add" ? "Price before VAT" : "Price including VAT"}
          unit={unit}
          large
          value={amount}
          onChange={setAmount}
          hint={mode === "add" ? "The net amount you will invoice." : "The total on the receipt or invoice."}
        />
      </form>

      <section className="panel p-5 sm:p-6" aria-live="polite" aria-label="Result">
        <p className="kicker">{mode === "add" ? "Total including VAT" : "Price before VAT"}</p>
        <p className="figure mt-3 text-[2.6rem] sm:text-6xl">{fmt(mode === "add" ? r.gross : r.net)}</p>

        <table className="ledger mt-6">
          <tbody>
            <tr>
              <th scope="row">Price before VAT</th>
              <td className="amt">{fmt(r.net)}</td>
            </tr>
            {r.parts.map((p) => (
              <tr key={p.label}>
                <th scope="row">
                  {p.label} <span className="text-ink-3">({pct(p.rate)})</span>
                </th>
                <td className="amt">{fmt(p.amount)}</td>
              </tr>
            ))}
            <tr className="total">
              <th scope="row">Total including VAT</th>
              <td className="amt">{fmt(r.gross)}</td>
            </tr>
          </tbody>
        </table>

        {country === "gh" && old && r.net > 0 && (
          <div className="note mt-5">
            Before 1 January 2026 the same sale carried {fmt(old.tax)} in VAT and levies (21.9%, including the 1% COVID-19
            levy) — {fmt(old.tax - r.tax)} more than today.
          </div>
        )}

        {country === "ng" && (
          <p className="mt-5 text-sm text-ink-2">
            Many basic food items, medical and pharmaceutical products, educational materials and some services are zero-rated
            or exempt under the Nigeria Tax Act 2025. Check the item before charging VAT.
          </p>
        )}

        <ShareRow query={query} text={`VAT on ${fmt(r.net)}: ${fmt(r.tax)} (${rateLabel}).`} />
      </section>
    </div>
  );
}
