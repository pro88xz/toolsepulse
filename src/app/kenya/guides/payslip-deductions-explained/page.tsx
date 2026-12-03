import Link from "next/link";
import type { Metadata } from "next";
import Flag from "@/components/Flag";
import JsonLd from "@/components/JsonLd";
import { PageHead, Sources } from "@/components/ui";
import { kenyaSimple } from "@/lib/tax/kenya";
import { kes } from "@/lib/format";
import { site, sources } from "@/lib/site";

const path = "/kenya/guides/payslip-deductions-explained";
const title = "Kenyan Payslip Deductions Explained (2026): PAYE, NSSF, SHIF, Housing Levy";
const description =
  "What each deduction on a Kenyan payslip is, how it is worked out in 2026, and the order they come off — with a full worked example for KES 100,000.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, type: "article" },
};

export default function Page() {
  const ex = kenyaSimple(100_000);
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
          { href: "/kenya", label: "Kenya" },
          { href: path, label: "Payslip deductions explained" },
        ]}
        kicker={
          <>
            <Flag code="ke" className="mr-2" /> Guide
          </>
        }
        title="Every deduction on a Kenyan payslip, explained"
        lead="Four statutory deductions come off a Kenyan salary. Here is what each one is, how it is worked out in 2026, and the order they apply in."
      />
      <article className="prose mt-10">
        <h2>The four deductions</h2>
        <table>
          <thead>
            <tr>
              <th>Deduction</th>
              <th>Rate (employee)</th>
              <th>Before PAYE?</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>NSSF (pension)</td><td>6% of pay up to KES 108,000; max KES 6,480</td><td>Yes</td></tr>
            <tr><td>SHIF (health)</td><td>2.75% of gross; min KES 300</td><td>Yes</td></tr>
            <tr><td>Affordable Housing Levy</td><td>1.5% of gross</td><td>Yes</td></tr>
            <tr><td>PAYE (income tax)</td><td>10% to 35%, less KES 2,400 relief</td><td>—</td></tr>
          </tbody>
        </table>

        <h2>NSSF</h2>
        <p>
          The National Social Security Fund is a pension. Since 1 February 2026 it is 6% of pay up to the lower earnings limit of
          KES 9,000 (Tier I, KES 540) plus 6% of pay between KES 9,000 and the upper limit of KES 108,000 (Tier II, up to KES
          5,940). The most an employee pays is KES 6,480 a month, and the employer pays the same again.
        </p>

        <h2>SHIF</h2>
        <p>
          The Social Health Insurance Fund replaced NHIF. Employees pay 2.75% of gross pay with no upper cap. Since the Tax Laws
          (Amendment) Act 2024, SHIF is deducted before PAYE is worked out.
        </p>

        <h2>Affordable Housing Levy</h2>
        <p>
          1.5% of gross pay from the employee, matched by 1.5% from the employer. It is also deducted before PAYE, and the old 15%
          housing relief no longer applies.
        </p>

        <h2>PAYE</h2>
        <p>
          PAYE is charged on what remains after the three deductions above, using the monthly bands: 10% on the first KES 24,000,
          25% up to KES 32,333, 30% up to KES 500,000, 32.5% up to KES 800,000 and 35% above. Personal relief of KES 2,400 a
          month is then taken off the tax.
        </p>

        <h2>Worked example: KES 100,000 a month</h2>
        <table>
          <tbody>
            <tr><td>Gross salary</td><td>{kes(100_000)}</td></tr>
            <tr><td>NSSF: 540 + 6% of 91,000</td><td>− {kes(ex.nssf)}</td></tr>
            <tr><td>SHIF: 2.75%</td><td>− {kes(ex.shif)}</td></tr>
            <tr><td>Housing levy: 1.5%</td><td>− {kes(ex.housingLevy)}</td></tr>
            <tr><td><strong>Taxable pay</strong></td><td><strong>{kes(ex.taxableMonthly)}</strong></td></tr>
            <tr><td>Tax: 2,400 + 2,083.25 + 30% of 57,417</td><td>{kes(ex.taxBeforeRelief)}</td></tr>
            <tr><td>Less personal relief</td><td>− {kes(ex.relief)}</td></tr>
            <tr><td>PAYE</td><td>− {kes(ex.payeMonthly)}</td></tr>
            <tr><td><strong>Take-home pay</strong></td><td><strong>{kes(ex.netMonthly)}</strong></td></tr>
          </tbody>
        </table>

        <div className="note mt-8">
          Check your own payslip with the{" "}
          <Link className="link" href="/kenya/paye-calculator">
            Kenya PAYE calculator
          </Link>
          .
        </div>
      </article>
      <Sources items={[sources.kePwcRates, sources.kePwcOther, sources.kePwcDeductions, sources.keKraPaye]} />
    </div>
  );
}
