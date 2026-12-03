import Link from "next/link";
import Flag from "@/components/Flag";
import type { Metadata } from "next";
import NigeriaCalculator from "@/components/NigeriaCalculator";
import JsonLd from "@/components/JsonLd";
import { PageHead, Sources } from "@/components/ui";
import { NG_BANDS_2026 } from "@/lib/tax/nigeria";
import { bandEdges } from "@/lib/tax/bands";
import { naira, pct } from "@/lib/format";
import { site, sources } from "@/lib/site";

const title = "Nigeria PAYE Calculator 2026 — Salary After Tax (Nigeria Tax Act 2025)";
const description =
  "Work out your take-home pay under the Nigeria Tax Act 2025: new 0–25% bands, 8% pension, NHF, NHIA and the new rent relief. Compare with what you paid under the 2025 rules.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/nigeria/paye-calculator" },
  openGraph: { title, description, url: "/nigeria/paye-calculator" },
};

export default function Page() {
  const bandRows = bandEdges(NG_BANDS_2026);

  return (
    <div className="wrap">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Nigeria PAYE and salary calculator (2026)",
          url: `${site.url}/nigeria/paye-calculator`,
          applicationCategory: "FinanceApplication",
          operatingSystem: "Any",
          offers: { "@type": "Offer", price: "0", priceCurrency: "NGN" },
          description,
        }}
      />
      <PageHead
        crumbs={[
          { href: "/nigeria", label: "Nigeria" },
          { href: "/nigeria/paye-calculator", label: "PAYE calculator" },
        ]}
        kicker={
          <>
            <Flag code="ng" className="mr-2" /> Nigeria Tax Act 2025
          </>
        }
        title="Nigeria salary & PAYE calculator"
        lead="Enter your gross pay to see your take-home pay, the PAYE tax in each band, and how much more or less you pay than under the 2025 rules."
      />

      <div className="mt-8">
        <NigeriaCalculator />
      </div>

      <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <article className="prose">
          <h2>How PAYE works from 1 January 2026</h2>
          <p>
            Your employer deducts PAYE (Pay As You Earn) from your salary every month and pays it to the tax authority of the
            state you live in. Since 1 January 2026 the tax is worked out under the Nigeria Tax Act 2025, which replaced the
            Personal Income Tax Act.
          </p>
          <ol>
            <li>
              <strong>Start with gross pay</strong> — basic salary plus all cash allowances for the year.
            </li>
            <li>
              <strong>Take off allowed deductions</strong> — your 8% pension contribution, National Housing Fund (2.5% of
              basic), health insurance (NHIA), life insurance premiums and interest on a mortgage for the home you live in.
            </li>
            <li>
              <strong>Take off rent relief</strong> if you rent your home: 20% of the rent you pay, up to {naira(500_000)} a
              year.
            </li>
            <li>
              <strong>Apply the bands</strong> below to what is left (your taxable income).
            </li>
          </ol>

          <h2>2026 income tax bands</h2>
          <table>
            <thead>
              <tr>
                <th>Yearly taxable income</th>
                <th>Rate</th>
              </tr>
            </thead>
            <tbody>
              {bandRows.map((r, i) => (
                <tr key={i}>
                  <td>
                    {Number.isFinite(r.to)
                      ? `${i === 0 ? "First" : "Next"} ${naira(r.to - r.from)} (${naira(r.from)} – ${naira(r.to)})`
                      : `Above ${naira(r.from)}`}
                  </td>
                  <td>{pct(r.rate)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            The consolidated relief allowance (₦200,000 or 1% of income, plus 20%) no longer exists, and neither does the 1%
            minimum tax. Employees on the national minimum wage of ₦70,000 a month or less pay no PAYE.
          </p>

          <h2>Questions people ask</h2>
          <h3>Will I pay less tax in 2026?</h3>
          <p>
            Most salaried workers pay less, because the first {naira(800_000)} is tax-free. With only the 8% pension deducted,
            PAYE is lower than in 2025 up to a gross salary of about ₦1.58 million a month and higher above it, where the 21%,
            23% and 25% bands bite. Rent relief pushes that point higher. The calculator shows your own before-and-after figure.
          </p>
          <h3>Do I get rent relief automatically?</h3>
          <p>
            No. You have to declare the rent you actually pay, and keep your tenancy agreement or rent receipts. Ask your
            employer how they want it declared for PAYE, or claim it when you file your yearly return.
          </p>
          <h3>Is pension charged on my whole salary?</h3>
          <p>
            The 8% employee contribution is charged on basic salary, housing and transport allowances. If you know those three
            figures, enter them under “More deductions” for a more exact result.
          </p>
          <h3>I am self-employed. Can I use this?</h3>
          <p>
            The bands are the same, but you pay on your profit after business expenses, and you must file a yearly return. See{" "}
            <Link href="/nigeria/guides/file-2026-tax-return">how to file your 2026 return</Link>.
          </p>
        </article>

        <aside className="space-y-6 text-sm">
          <div className="panel p-5">
            <p className="kicker">Quick answers</p>
            <ul className="mt-3 space-y-2">
              <li>
                <Link className="link" href="/nigeria/salary/100000">
                  ₦100,000 a month after tax
                </Link>
              </li>
              <li>
                <Link className="link" href="/nigeria/salary/300000">
                  ₦300,000 a month after tax
                </Link>
              </li>
              <li>
                <Link className="link" href="/nigeria/salary/500000">
                  ₦500,000 a month after tax
                </Link>
              </li>
              <li>
                <Link className="link" href="/nigeria/salary/1000000">
                  ₦1,000,000 a month after tax
                </Link>
              </li>
              <li>
                <Link className="link" href="/nigeria/salary">
                  All salaries
                </Link>
              </li>
            </ul>
          </div>
          <div className="panel p-5">
            <p className="kicker">Read next</p>
            <ul className="mt-3 space-y-2">
              <li>
                <Link className="link" href="/nigeria/guides/tax-act-2025-what-changed">
                  What the Nigeria Tax Act 2025 changed
                </Link>
              </li>
              <li>
                <Link className="link" href="/nigeria/guides/file-2026-tax-return">
                  Filing your 2026 tax return (due 31 March 2027)
                </Link>
              </li>
            </ul>
          </div>
        </aside>
      </div>

      <Sources items={[sources.ngPwcRates, sources.ngPwcDeductions, sources.ngRentRelief, sources.ngEyAct]} />
    </div>
  );
}
