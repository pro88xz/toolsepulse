import Link from "next/link";
import Flag from "@/components/Flag";
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { PageHead, Sources } from "@/components/ui";
import { sierraLeonePaye } from "@/lib/tax/sierraLeone";
import { leone } from "@/lib/format";
import { site, sources } from "@/lib/site";

const path = "/sierra-leone/guides/paye-and-nassit-explained";
const title = "Sierra Leone PAYE and NASSIT Explained (New Leones, 2026)";
const description =
  "How PAYE and NASSIT are worked out in Sierra Leone: the 0–30% monthly bands in new leones, the NLe 600 tax-free allowance, leave allowance and a worked example from the NRA.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, type: "article" },
};

export default function Page() {
  // A worked example in new leones.
  const ex = sierraLeonePaye({ basicMonthly: 4_000, allowancesMonthly: 1_500, nassit: true });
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
          { href: "/sierra-leone", label: "Sierra Leone" },
          { href: path, label: "PAYE and NASSIT explained" },
        ]}
        kicker={
          <>
            <Flag code="sl" className="mr-2" /> Guide
          </>
        }
        title="PAYE and NASSIT in Sierra Leone, explained"
        lead="What comes off your salary each month, why, and how to check your payslip — in new leones."
      />
      <article className="prose mt-10">
        <h2>The short version</h2>
        <ul>
          <li>Your employer deducts PAYE and your NASSIT contribution every payday.</li>
          <li>NASSIT is 5% of your basic salary from you and 10% from your employer — 15% in total.</li>
          <li>Your 5% NASSIT comes off your basic salary before PAYE is worked out.</li>
          <li>The first NLe 600 a month of allowances is not taxed.</li>
          <li>PAYE rates run from 0% to 30% in monthly bands of NLe 600.</li>
        </ul>

        <h2>The monthly bands</h2>
        <table>
          <thead>
            <tr>
              <th>Chargeable income per month</th>
              <th>Rate</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>First NLe 600</td><td>0%</td></tr>
            <tr><td>Next NLe 600 (NLe 600 – 1,200)</td><td>15%</td></tr>
            <tr><td>Next NLe 600 (NLe 1,200 – 1,800)</td><td>20%</td></tr>
            <tr><td>Next NLe 600 (NLe 1,800 – 2,400)</td><td>25%</td></tr>
            <tr><td>Above NLe 2,400</td><td>30%</td></tr>
          </tbody>
        </table>
        <p>
          The National Revenue Authority publishes these as Le 600,000 steps in old leones. Since the 2022 redenomination,
          Le 1,000 old = NLe 1, so the steps are NLe 600. The Finance Act 2025 did not change them.
        </p>

        <h2>A worked example</h2>
        <p>Basic salary NLe 4,000 and allowances of NLe 1,500 a month:</p>
        <table>
          <tbody>
            <tr><td>Basic salary</td><td>{leone(4_000)}</td></tr>
            <tr><td>Less NASSIT at 5%</td><td>− {leone(ex.nassitEmployee)}</td></tr>
            <tr><td>Allowances, less the NLe 600 tax-free</td><td>{leone(1_500 - ex.taxFreeAllowances)}</td></tr>
            <tr><td><strong>Chargeable income</strong></td><td><strong>{leone(ex.chargeableMonthly)}</strong></td></tr>
            <tr><td>PAYE: 0 + 90 + 120 + 150 + 30% of the rest</td><td>{leone(ex.payeMonthly)}</td></tr>
            <tr><td><strong>Take-home</strong> (5,500 − NASSIT − PAYE)</td><td><strong>{leone(ex.netMonthly)}</strong></td></tr>
          </tbody>
        </table>
        <p>
          The NRA’s own guide works through a larger example the same way: NASSIT off basic, allowances consolidated and reduced
          by the tax-free amount, then bonus, overtime and other pay added in full before the bands are applied. Our calculator
          reproduces the NRA’s result exactly.
        </p>

        <h2>Other things on your payslip</h2>
        <ul>
          <li>
            <strong>Bonus, overtime, tips and awards</strong> are taxed in full in the month they are paid.
          </li>
          <li>
            <strong>Leave allowance</strong>: only the part above one month’s basic salary is taxed, in the month it is paid.
          </li>
          <li>
            <strong>Benefits in kind</strong> (car, housing, utilities paid by your employer) are taxed at your highest band.
          </li>
          <li>Employers file the monthly PAYE return and pay it over by the 15th of the following month.</li>
        </ul>

        <div className="note mt-8">
          Check your own pay with the{" "}
          <Link className="link" href="/sierra-leone/paye-calculator">
            Sierra Leone PAYE calculator
          </Link>
          .
        </div>
      </article>
      <Sources items={[sources.slNraGuide, sources.slFinanceAct2025]} />
    </div>
  );
}
