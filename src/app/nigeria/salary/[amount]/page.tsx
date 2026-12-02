import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import NigeriaCalculator from "@/components/NigeriaCalculator";
import { BandTable, PageHead, SectionTitle, Sources } from "@/components/ui";
import { nigeriaPaye2026, nigeriaSimple } from "@/lib/tax/nigeria";
import { naira, pct } from "@/lib/format";
import { NG_SALARIES, neighbours } from "@/lib/salaries";
import { sources } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return NG_SALARIES.map((a) => ({ amount: String(a) }));
}

function parse(amount: string) {
  const n = Number(amount);
  return (NG_SALARIES as readonly number[]).includes(n) ? n : undefined;
}

export async function generateMetadata({ params }: { params: Promise<{ amount: string }> }): Promise<Metadata> {
  const gross = parse((await params).amount);
  if (!gross) return {};
  const { now } = nigeriaSimple(gross);
  const net = naira(now.netAnnual / 12);
  const title = `${naira(gross)} Salary After Tax in Nigeria (2026) — ${net} Take-Home`;
  const description = `On ${naira(gross)} a month you take home ${net} after 8% pension and ${naira(now.taxAnnual / 12)} PAYE under the Nigeria Tax Act 2025. Full breakdown, tax bands and 2025 comparison.`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/nigeria/salary/${gross}` },
    openGraph: { title, description, url: `/nigeria/salary/${gross}` },
  };
}

const RENTS = [600_000, 1_200_000, 2_500_000];

export default async function Page({ params }: { params: Promise<{ amount: string }> }) {
  const gross = parse((await params).amount);
  if (!gross) notFound();

  const { input, now, before } = nigeriaSimple(gross);
  const m = (a: number) => a / 12;
  const pension = now.payrollDeductions[0]?.amount ?? 0;
  const diff = m(before.taxAnnual - now.taxAnnual);
  const { prev, next } = neighbours(NG_SALARIES, gross);

  const withRent = RENTS.map((rent) => {
    const r = nigeriaPaye2026({ ...input, rentAnnual: rent });
    return { rent, tax: m(r.taxAnnual), net: m(r.netAnnual), saving: m(now.taxAnnual - r.taxAnnual) };
  });

  const figures = [
    { label: "Take-home a month", value: naira(m(now.netAnnual)), strong: true },
    { label: "PAYE a month", value: naira(m(now.taxAnnual)) },
    { label: "Pension (8%) a month", value: naira(m(pension)) },
    { label: "Effective tax rate", value: pct(now.effectiveRate) },
  ];

  return (
    <div className="wrap">
      <PageHead
        crumbs={[
          { href: "/nigeria", label: "Nigeria" },
          { href: "/nigeria/salary", label: "Salary after tax" },
          { href: `/nigeria/salary/${gross}`, label: naira(gross) },
        ]}
        kicker={
          <>
            <span className="tag mr-2 text-ink">NG</span> Salary after tax · 2026 rules
          </>
        }
        title={`${naira(gross)} a month after tax in Nigeria`}
        lead={
          <>
            On a gross salary of {naira(gross)} a month ({naira(gross * 12)} a year) you take home{" "}
            <strong className="text-ink">{naira(m(now.netAnnual))}</strong> a month after your 8% pension and PAYE under the
            Nigeria Tax Act 2025.
          </>
        }
      />

      <dl className="mt-8 grid grid-cols-1 border-l border-t border-rule sm:grid-cols-2 lg:grid-cols-4">
        {figures.map((f) => (
          <div key={f.label} className={`flex items-baseline justify-between gap-4 border-b border-r border-rule px-4 py-3 sm:block sm:p-5 ${f.strong ? "bg-surface" : ""}`}>
            <dt className="kicker">{f.label}</dt>
            <dd className={`figure text-right sm:mt-3 sm:text-left ${f.strong ? "text-3xl sm:text-5xl" : "text-2xl sm:text-3xl"}`}>{f.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-2">
        <section aria-labelledby="breakdown">
          <SectionTitle kicker="Breakdown" id="breakdown">
            Where your {naira(gross)} goes
          </SectionTitle>
          <div className="scroll-x">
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
              <tr>
                <th scope="row">Gross salary</th>
                <td className="amt">{naira(gross)}</td>
                <td className="amt">{naira(gross * 12)}</td>
              </tr>
              <tr>
                <th scope="row">Pension (8%)</th>
                <td className="amt out">−{naira(m(pension))}</td>
                <td className="amt out">−{naira(pension)}</td>
              </tr>
              <tr>
                <th scope="row">
                  PAYE income tax
                  <span className="sub">On taxable income of {naira(now.taxableAnnual)} a year</span>
                </th>
                <td className="amt out">−{naira(m(now.taxAnnual))}</td>
                <td className="amt out">−{naira(now.taxAnnual)}</td>
              </tr>
              <tr className="total">
                <th scope="row">Take-home pay</th>
                <td className="amt">{naira(m(now.netAnnual))}</td>
                <td className="amt">{naira(now.netAnnual)}</td>
              </tr>
            </tbody>
          </table>
          </div>
          <p className="mt-3 text-xs text-ink-3">
            Assumes the 8% pension is charged on the whole salary and no other deductions or reliefs. Use the calculator below
            for your exact case.
          </p>
        </section>

        <section aria-labelledby="bands">
          <SectionTitle kicker="Tax bands" id="bands">
            How the {naira(m(now.taxAnnual))} PAYE is worked out
          </SectionTitle>
          <BandTable rows={now.bands.rows} country="ng" caption={`Tax bands applied to ${naira(now.taxableAnnual)} taxable income`} />
          <p className="mt-3 text-sm text-ink-2">
            Yearly figures. Your top band is {pct(now.bands.marginalRate)}: of every extra ₦1,000 you earn, about{" "}
            {naira(1000 * (1 - 0.08) * now.bands.marginalRate)} goes in tax.
          </p>
        </section>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-2">
        <section aria-labelledby="compare">
          <SectionTitle kicker="2025 vs 2026" id="compare">
            {Math.round(diff) === 0
              ? "About the same as 2025"
              : `${naira(Math.abs(diff))} ${diff > 0 ? "less" : "more"} tax a month than in 2025`}
          </SectionTitle>
          <div className="scroll-x">
          <table className="ledger text-[0.92rem] sm:text-base">
            <thead>
              <tr>
                <th scope="col"><span className="sr-only">Item</span></th>
                <th scope="col" className="amt kicker">
                  2025 rules
                </th>
                <th scope="col" className="amt kicker">
                  2026 rules
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Relief</th>
                <td className="amt">{naira(before.craAnnual)} CRA</td>
                <td className="amt">₦800,000 at 0%</td>
              </tr>
              <tr>
                <th scope="row">PAYE a month</th>
                <td className="amt">{naira(m(before.taxAnnual))}</td>
                <td className="amt">{naira(m(now.taxAnnual))}</td>
              </tr>
              <tr className="total">
                <th scope="row">Take-home a month</th>
                <td className="amt">{naira(m(before.netAnnual))}</td>
                <td className="amt">{naira(m(now.netAnnual))}</td>
              </tr>
            </tbody>
          </table>
          </div>
          <p className="mt-3 text-xs text-ink-3">
            2025 rules: Personal Income Tax Act with the consolidated relief allowance (CRA), bands from 7% to 24% and the 1%
            minimum tax{before.minimumTaxApplied ? ", which applies at this salary" : ""}.
          </p>
        </section>

        <section aria-labelledby="rent">
          <SectionTitle kicker="Rent relief" id="rent">
            If you pay rent
          </SectionTitle>
          <div className="scroll-x">
          <table className="ledger text-[0.92rem] sm:text-base">
            <thead>
              <tr>
                <th scope="col" className="kicker">
                  Yearly rent
                </th>
                <th scope="col" className="amt kicker">
                  PAYE / month
                </th>
                <th scope="col" className="amt kicker">
                  Take-home / month
                </th>
              </tr>
            </thead>
            <tbody>
              {withRent.map((w) => (
                <tr key={w.rent}>
                  <td>{naira(w.rent)}</td>
                  <td className="amt">{naira(w.tax)}</td>
                  <td className="amt">
                    {naira(w.net)}
                    {w.saving > 0.5 && <span className="sub">+{naira(w.saving)} a month</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
          <p className="mt-3 text-xs text-ink-3">
            Rent relief is 20% of the rent you pay, capped at ₦500,000 a year. You must declare the actual rent and keep proof.
          </p>
        </section>
      </div>

      <section className="mt-14" aria-labelledby="calc">
        <SectionTitle kicker="Your situation" id="calc">
          Adjust for NHF, rent, health insurance and more
        </SectionTitle>
        <NigeriaCalculator initialMonthly={gross} linkable={false} />
      </section>

      <nav aria-label="Other salaries" className="mt-14 border-t border-rule pt-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {prev ? (
            <Link className="btn" href={`/nigeria/salary/${prev}`}>
              ← {naira(prev)} a month
            </Link>
          ) : (
            <span />
          )}
          <Link className="link text-sm font-semibold" href="/nigeria/salary">
            All Nigerian salaries
          </Link>
          {next ? (
            <Link className="btn" href={`/nigeria/salary/${next}`}>
              {naira(next)} a month →
            </Link>
          ) : (
            <span />
          )}
        </div>
      </nav>

      <Sources items={[sources.ngPwcRates, sources.ngPwcDeductions, sources.ngRentRelief]} />
    </div>
  );
}
