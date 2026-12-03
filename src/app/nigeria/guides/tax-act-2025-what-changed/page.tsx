import Link from "next/link";
import Flag from "@/components/Flag";
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { PageHead, Sources } from "@/components/ui";
import { nigeriaSimple, NG_BANDS_2025, NG_BANDS_2026 } from "@/lib/tax/nigeria";
import { naira, pct } from "@/lib/format";
import { site, sources } from "@/lib/site";

const path = "/nigeria/guides/tax-act-2025-what-changed";
const title = "Nigeria Tax Act 2025: What Changed for Salary Earners in 2026";
const description =
  "The new income tax bands, the end of the consolidated relief allowance, the new rent relief and who pays more or less — with worked figures for common salaries.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, type: "article" },
};

function bandText(bands: typeof NG_BANDS_2026) {
  let from = 0;
  return bands.map((b, i) => {
    const text = Number.isFinite(b.width) ? `${i === 0 ? "First" : "Next"} ${naira(b.width)}` : `Above ${naira(from)}`;
    from += b.width;
    return { text, rate: pct(b.rate) };
  });
}

const EXAMPLES = [100_000, 200_000, 300_000, 500_000, 1_000_000, 1_500_000, 2_000_000, 5_000_000];

export default function Page() {
  const newBands = bandText(NG_BANDS_2026);
  const oldBands = bandText(NG_BANDS_2025);
  const examples = EXAMPLES.map((g) => {
    const { now, before } = nigeriaSimple(g);
    return { g, old: before.taxAnnual / 12, now: now.taxAnnual / 12 };
  });

  return (
    <div className="wrap">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: title,
          description,
          dateModified: site.rulesCheckedISO,
          author: { "@type": "Organization", name: site.name, url: site.url },
          publisher: { "@type": "Organization", name: site.name, url: site.url },
          mainEntityOfPage: `${site.url}${path}`,
        }}
      />
      <PageHead
        crumbs={[
          { href: "/nigeria", label: "Nigeria" },
          { href: path, label: "What changed in 2026" },
        ]}
        kicker={
          <>
            <Flag code="ng" className="mr-2" /> Guide
          </>
        }
        title="The Nigeria Tax Act 2025: what changed for salary earners"
        lead="Since 1 January 2026, PAYE is worked out under a new law. Here is what moved, in plain terms, with the numbers."
      />

      <article className="prose mt-10">
        <h2>The short version</h2>
        <ul>
          <li>The Nigeria Tax Act 2025 was signed on 26 June 2025 and took effect on 1 January 2026.</li>
          <li>
            The first {naira(800_000)} of yearly taxable income is taxed at 0%. Rates then run 15%, 18%, 21%, 23% and 25%.
          </li>
          <li>The consolidated relief allowance (CRA) is gone. So is the 1% minimum tax.</li>
          <li>Tenants get a new rent relief: 20% of the rent they pay, up to {naira(500_000)} a year.</li>
          <li>Pension, NHF, health insurance, life insurance and mortgage interest on your own home are still deductible.</li>
          <li>Workers on the national minimum wage (₦70,000 a month) or less pay no PAYE.</li>
        </ul>

        <h2>Old bands and new bands</h2>
        <div className="scroll-x">
          <table>
            <thead>
              <tr>
                <th>2025 (Personal Income Tax Act)</th>
                <th>Rate</th>
                <th>2026 (Nigeria Tax Act)</th>
                <th>Rate</th>
              </tr>
            </thead>
            <tbody>
              {newBands.map((n, i) => (
                <tr key={i}>
                  <td>{oldBands[i]?.text}</td>
                  <td>{oldBands[i]?.rate}</td>
                  <td>{n.text}</td>
                  <td>{n.rate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Under the old law, the CRA — {naira(200_000)} or 1% of gross income, whichever was higher, plus 20% of gross income —
          was taken off before the bands applied. Under the new law there is no CRA; instead the whole first{" "}
          {naira(800_000)} is tax-free.
        </p>

        <h2>Who pays more, who pays less</h2>
        <p>
          Monthly PAYE for a salaried worker paying 8% pension, with no rent relief or other deductions:
        </p>
        <div className="scroll-x">
          <table>
            <thead>
              <tr>
                <th>Gross / month</th>
                <th>2025 PAYE</th>
                <th>2026 PAYE</th>
                <th>Change</th>
              </tr>
            </thead>
            <tbody>
              {examples.map((e) => (
                <tr key={e.g}>
                  <td>
                    <Link href={`/nigeria/salary/${e.g}`}>{naira(e.g)}</Link>
                  </td>
                  <td>{naira(e.old)}</td>
                  <td>{naira(e.now)}</td>
                  <td>
                    {e.now < e.old ? "−" : "+"}
                    {naira(Math.abs(e.now - e.old))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          On these assumptions PAYE falls for gross salaries up to about ₦1.58 million a month and rises above that. Rent
          relief moves the point up: someone paying {naira(2_500_000)} a year in rent gets the full {naira(500_000)} relief,
          worth up to {naira(500_000 * 0.25)} a year at the top rate.
        </p>

        <h2>Rent relief, in detail</h2>
        <p>
          Rent relief is the lower of {naira(500_000)} or 20% of the annual rent you pay for your home. It is only granted if
          you declare the rent you actually pay, and you should keep the tenancy agreement or receipts. Homeowners who pay no
          rent do not get it; their relief is the 0% band and, where it applies, mortgage interest on the home they live in.
        </p>

        <h2>What stays the same</h2>
        <ul>
          <li>Your employer still deducts PAYE monthly and pays it to the tax authority of your state of residence.</li>
          <li>The 8% employee pension contribution is still deducted before tax.</li>
          <li>
            Employees whose only income is their salary are covered by PAYE, but individuals with other income — and the
            self-employed — must file a yearly return. See{" "}
            <Link href="/nigeria/guides/file-2026-tax-return">filing your 2026 return</Link>.
          </li>
        </ul>

        <div className="note mt-8">
          Check your own figure with the{" "}
          <Link className="link" href="/nigeria/paye-calculator">
            Nigeria PAYE calculator
          </Link>
          , which shows 2025 and 2026 side by side.
        </div>
      </article>

      <Sources items={[sources.ngEyAct, sources.ngPwcRates, sources.ngPwcDeductions, sources.ngRentRelief, sources.ngActText]} />
    </div>
  );
}
