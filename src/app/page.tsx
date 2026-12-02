import Link from "next/link";
import type { Metadata } from "next";
import { nigeriaSimple } from "@/lib/tax/nigeria";
import { ghanaSimple } from "@/lib/tax/ghana";
import { cedi, naira, pct } from "@/lib/format";
import { site } from "@/lib/site";
import { SectionTitle } from "@/components/ui";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const NG_FEATURED = [100_000, 200_000, 300_000, 500_000, 1_000_000];
const GH_FEATURED = [2_000, 3_000, 5_000, 10_000, 20_000];

const changes = [
  {
    figure: "₦800,000",
    title: "Tax-free income in Nigeria",
    body: "The first ₦800,000 of yearly taxable income is taxed at 0% from 1 January 2026. The old consolidated relief allowance is gone.",
    href: "/nigeria/guides/tax-act-2025-what-changed",
  },
  {
    figure: "₦500,000",
    title: "New rent relief cap",
    body: "Tenants in Nigeria can deduct 20% of the rent they pay, up to ₦500,000 a year, if they declare it with proof.",
    href: "/nigeria/guides/tax-act-2025-what-changed",
  },
  {
    figure: "GH₵588",
    title: "Tax-free pay in Ghana",
    body: "From 1 September 2026 the first GH₵588 of monthly chargeable income is tax-free, up from GH₵490. The middle bands are narrower.",
    href: "/ghana/guides/paye-changes-september-2026",
  },
  {
    figure: "20%",
    title: "Ghana’s new VAT rate",
    body: "VAT, NHIL and GETFund now sit on the same base for a flat 20%, down from 21.9%. The 1% COVID-19 levy is gone.",
    href: "/ghana/guides/vat-changes-2026",
  },
];

const dates = [
  { date: "15th, monthly", country: "GH", text: "Employers pay over the previous month’s PAYE to the GRA." },
  { date: "31 Jan 2027", country: "NG", text: "Employers file the annual return of staff pay and PAYE for 2026." },
  { date: "31 Mar 2027", country: "NG", text: "Individuals, including the self-employed, file their 2026 income tax return." },
];

export default function Home() {
  return (
    <>
      <section className="border-b border-ink">
        <div className="wrap grid grid-cols-1 gap-10 pb-12 pt-12 sm:pt-16 lg:grid-cols-[1.35fr_1fr] lg:items-end">
          <div>
            <p className="kicker">Nigeria · Ghana · Updated for 2026</p>
            <h1 className="display mt-4 text-[2.6rem] sm:text-6xl lg:text-[4.25rem]">
              What you really take home under the 2026 tax rules.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-ink-2">
              Salary, PAYE and VAT calculators built on the Nigeria Tax Act 2025 and Ghana’s Income Tax (Amendment) Act 2026.
              Every band, deduction and source is shown, so you can check the number yourself.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/nigeria/paye-calculator" className="btn btn-primary">
                <span className="tag">NG</span> Nigeria salary calculator
              </Link>
              <Link href="/ghana/paye-calculator" className="btn btn-primary">
                <span className="tag">GH</span> Ghana salary calculator
              </Link>
            </div>
          </div>
          <aside className="panel p-5" aria-label="Key dates">
            <p className="kicker">Key dates</p>
            <ul className="mt-3 divide-y divide-rule-soft">
              {dates.map((d) => (
                <li key={d.date} className="grid grid-cols-[6.5rem_1fr] gap-3 py-3 text-sm">
                  <span className="font-semibold">
                    {d.date}
                    <span className="tag ml-1 mt-1 align-middle text-ink-3">{d.country}</span>
                  </span>
                  <span className="text-ink-2">{d.text}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="wrap py-14" aria-labelledby="desks">
        <h2 id="desks" className="sr-only">
          Calculators by country
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <CountryDesk
            code="NG"
            name="Nigeria"
            law="Nigeria Tax Act 2025 · in force 1 January 2026"
            base="/nigeria"
            tools={[
              { href: "/nigeria/paye-calculator", label: "PAYE & salary calculator", note: "Pension, NHF, rent relief, old vs new" },
              { href: "/nigeria/salary", label: "Salary after tax table", note: "₦70,000 to ₦10m a month" },
              { href: "/nigeria/vat-calculator", label: "VAT calculator", note: "Add or remove 7.5%" },
            ]}
            rows={NG_FEATURED.map((g) => {
              const { now } = nigeriaSimple(g);
              return { gross: naira(g), net: naira(now.netAnnual / 12), rate: pct(now.effectiveRate), href: `/nigeria/salary/${g}` };
            })}
            footnote="Monthly, with 8% pension and no other reliefs."
          />
          <CountryDesk
            code="GH"
            name="Ghana"
            law="Income Tax (Amendment) Act 2026 · from 1 September 2026"
            base="/ghana"
            tools={[
              { href: "/ghana/paye-calculator", label: "PAYE & SSNIT calculator", note: "Basic, allowances, Sept vs Jan rates" },
              { href: "/ghana/salary", label: "Salary after tax table", note: "GH₵1,000 to GH₵75,000 a month" },
              { href: "/ghana/vat-calculator", label: "VAT calculator", note: "VAT, NHIL and GETFund at 20%" },
            ]}
            rows={GH_FEATURED.map((g) => {
              const { now } = ghanaSimple(g);
              return { gross: `GH₵${g.toLocaleString("en")}`, net: cedi(now.netMonthly), rate: pct(now.effectiveRate), href: `/ghana/salary/${g}` };
            })}
            footnote="Monthly, all basic salary, with 5.5% SSNIT."
          />
        </div>
      </section>

      <section className="border-y border-rule bg-surface">
        <div className="wrap py-14">
          <SectionTitle kicker="2026 at a glance">Four changes that move your pay</SectionTitle>
          <ol className="grid grid-cols-1 gap-px overflow-hidden border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
            {changes.map((c, i) => (
              <li key={c.title} className="flex flex-col bg-surface p-5">
                <span className="text-xs font-semibold text-ink-3">0{i + 1}</span>
                <span className="figure mt-3 text-4xl">{c.figure}</span>
                <h3 className="mt-3 font-semibold">{c.title}</h3>
                <p className="mt-2 flex-1 text-sm text-ink-2">{c.body}</p>
                <Link href={c.href} className="link mt-4 text-sm font-semibold">
                  Read the details
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap grid grid-cols-1 gap-10 py-14 md:grid-cols-3">
        <div>
          <p className="kicker">Why trust these numbers</p>
          <h2 className="display mt-2 text-3xl">Checked against the law, not copied from a blog.</h2>
        </div>
        <ul className="space-y-4 text-ink-2 md:col-span-2 md:columns-2 md:gap-10">
          <li className="break-inside-avoid">
            <strong className="text-ink">Every band is shown.</strong> Each result lists the bands your income reached and the
            tax in each one, so you can redo the sum on paper.
          </li>
          <li className="break-inside-avoid">
            <strong className="text-ink">Sources on every page.</strong> Rates come from the Acts and from published summaries by
            PwC, KPMG, EY and payroll providers. Rules last checked {site.rulesChecked}.
          </li>
          <li className="break-inside-avoid">
            <strong className="text-ink">Old and new side by side.</strong> See what you paid under the 2025 rules and what
            changes now.
          </li>
          <li className="break-inside-avoid">
            <strong className="text-ink">Private by design.</strong> Calculations run in your browser. No sign-up, and nothing you
            type is stored.
          </li>
        </ul>
      </section>
    </>
  );
}

function CountryDesk({
  code,
  name,
  law,
  base,
  tools,
  rows,
  footnote,
}: {
  code: string;
  name: string;
  law: string;
  base: string;
  tools: { href: string; label: string; note: string }[];
  rows: { gross: string; net: string; rate: string; href: string }[];
  footnote: string;
}) {
  return (
    <article className="panel flex flex-col">
      <header className="flex items-start justify-between gap-4 border-b border-rule p-5">
        <div>
          <h3 className="display text-3xl">
            <Link href={base} className="no-underline hover:text-accent">
              {name}
            </Link>
          </h3>
          <p className="mt-1 text-sm text-ink-3">{law}</p>
        </div>
        <span className="tag">{code}</span>
      </header>
      <ul className="divide-y divide-rule-soft px-5">
        {tools.map((t) => (
          <li key={t.href}>
            <Link href={t.href} className="group flex items-baseline justify-between gap-4 py-3 no-underline">
              <span className="font-semibold group-hover:text-accent group-hover:underline">{t.label}</span>
              <span className="text-right text-xs text-ink-3">{t.note}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-auto border-t border-rule p-5">
        <table className="ledger text-sm">
          <thead>
            <tr>
              <th scope="col" className="kicker">
                Gross
              </th>
              <th scope="col" className="amt kicker">
                Take-home
              </th>
              <th scope="col" className="amt kicker">
                Tax rate
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.href}>
                <td>
                  <Link href={r.href} className="link">
                    {r.gross}
                  </Link>
                </td>
                <td className="amt font-semibold">{r.net}</td>
                <td className="amt text-ink-2">{r.rate}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-2 text-xs text-ink-3">{footnote}</p>
      </div>
    </article>
  );
}
