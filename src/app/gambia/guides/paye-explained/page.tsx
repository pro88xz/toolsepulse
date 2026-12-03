import Link from "next/link";
import type { Metadata } from "next";
import Flag from "@/components/Flag";
import JsonLd from "@/components/JsonLd";
import { PageHead, Sources } from "@/components/ui";
import { gambiaSimple } from "@/lib/tax/gambia";
import { dalasi } from "@/lib/format";
import { site, sources } from "@/lib/site";

const path = "/gambia/guides/paye-explained";
const title = "PAYE in The Gambia Explained (2026): Bands, Tax-Free Pay, Worked Example";
const description =
  "How employment income tax works in The Gambia: the D36,000 tax-free amount, the 5%–25% bands, what counts as employment income, who is exempt, and a worked example.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, type: "article" },
};

export default function Page() {
  const ex = gambiaSimple(50_000);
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
          { href: "/gambia", label: "The Gambia" },
          { href: path, label: "PAYE explained" },
        ]}
        kicker={
          <>
            <Flag code="gm" className="mr-2" /> Guide
          </>
        }
        title="PAYE in The Gambia, explained"
        lead="Employment income tax is simple in The Gambia: one tax-free amount, five bands, and no deductions. Here is how it works."
      />
      <article className="prose mt-10">
        <h2>The short version</h2>
        <ul>
          <li>Employees earning more than D3,000 a month (D36,000 a year) pay employment income tax through PAYE.</li>
          <li>The rates rise from 5% to 25% in D10,000 steps of yearly income; everything above D76,000 a year is taxed at 25%.</li>
          <li>No deductions are allowed: tax is charged on total employment income.</li>
          <li>Employers deduct the tax and pay it to the GRA by the 15th of the following month.</li>
          <li>For employees with only one job, PAYE is a final tax — no return is needed.</li>
        </ul>

        <h2>What counts as employment income</h2>
        <p>
          Wages, salaries, bonuses, leave pay, overtime, fees and allowances, commissions, termination payments and any other
          payment from employment — whether in cash, by cheque or by bank transfer, including to foreign accounts.
        </p>

        <h2>Worked example: D50,000 a month</h2>
        <p>This is the example the GRA uses in its PAYE brochure, worked monthly:</p>
        <table>
          <tbody>
            <tr><td>First D3,000 at 0%</td><td>D0.00</td></tr>
            <tr><td>Next D833.33 at 5%</td><td>D41.67</td></tr>
            <tr><td>Next D833.33 at 10%</td><td>D83.33</td></tr>
            <tr><td>Next D833.33 at 15%</td><td>D125.00</td></tr>
            <tr><td>Next D833.33 at 20%</td><td>D166.67</td></tr>
            <tr><td>Remaining D43,666.68 at 25%</td><td>D10,916.67</td></tr>
            <tr><td><strong>PAYE for the month</strong></td><td><strong>{dalasi(ex.payeMonthly)}</strong></td></tr>
            <tr><td><strong>Take-home</strong></td><td><strong>{dalasi(ex.netMonthly)}</strong></td></tr>
          </tbody>
        </table>
        <p>
          The GRA shows D11,333.34 because it rounds each band first; the exact figure is {dalasi(ex.payeMonthly)}. Its short
          cut for yearly income above D76,000 gives the same: (D600,000 − D76,000) × 25% + D5,000 = D136,000 a year.
        </p>

        <h2>Who is exempt</h2>
        <ul>
          <li>The employment income of the President of The Gambia.</li>
          <li>Non-commissioned officers of the Gambia Armed Forces.</li>
          <li>Foreign diplomats and government pensioners.</li>
          <li>Those exempted by the President and approved by the National Assembly.</li>
          <li>Employment income earned abroad that is already taxed in that country.</li>
        </ul>

        <h2>What changed recently</h2>
        <p>
          The tax-free amount rose from D24,000 to D36,000 a year, moving every band up by D12,000; the rates themselves (5% to
          25%) did not change.
        </p>

        <div className="note mt-8">
          Work out your own figure with the{" "}
          <Link className="link" href="/gambia/paye-calculator">
            Gambia PAYE calculator
          </Link>
          .
        </div>
      </article>
      <Sources items={[sources.gmGraBrochure, sources.gmGraFaq, sources.gmBudget2025]} />
    </div>
  );
}
