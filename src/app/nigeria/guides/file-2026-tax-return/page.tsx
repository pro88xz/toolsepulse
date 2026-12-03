import Link from "next/link";
import Flag from "@/components/Flag";
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { PageHead, Sources } from "@/components/ui";
import { site, sources } from "@/lib/site";

const path = "/nigeria/guides/file-2026-tax-return";
const title = "How to File Your 2026 Personal Income Tax Return in Nigeria (Due 31 March 2027)";
const description =
  "Who must file a 2026 return under Nigeria's new tax law, the 31 January and 31 March 2027 deadlines, what to prepare and where to file.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, type: "article" },
};

export default function Page() {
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
          { href: path, label: "Filing your 2026 return" },
        ]}
        kicker={
          <>
            <Flag code="ng" className="mr-2" /> Guide · Deadline 31 March 2027
          </>
        }
        title="Filing your 2026 personal income tax return"
        lead="2026 is the first year taxed under the Nigeria Tax Act 2025, so the returns due in early 2027 are the first under the new rules. Here is what applies to you."
      />

      <article className="prose mt-10">
        <h2>The dates</h2>
        <table>
          <thead>
            <tr>
              <th>Deadline</th>
              <th>Who</th>
              <th>What</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <strong>31 January 2027</strong>
              </td>
              <td>Employers</td>
              <td>Annual return of each employee’s 2026 pay and the PAYE deducted.</td>
            </tr>
            <tr>
              <td>
                <strong>31 March 2027</strong>
              </td>
              <td>Individuals</td>
              <td>Your own return of 2026 income, including self-employment and other income.</td>
            </tr>
          </tbody>
        </table>
        <p>
          State tax authorities have extended deadlines before — Lagos moved its 2026 individual deadline from 1 April to 14
          April — but plan for 31 March and check your state’s notice.
        </p>

        <h2>Do you need to file?</h2>
        <ul>
          <li>
            <strong>Self-employed people, freelancers and business owners:</strong> yes. You have no employer deducting PAYE, so
            you must declare your income and pay the tax yourself.
          </li>
          <li>
            <strong>Employees with other income</strong> (rent from property, side business, a second job): yes, to declare the
            income PAYE did not cover.
          </li>
          <li>
            <strong>Employees whose only income is salary:</strong> the reforms set out a filing obligation for individuals.
            Several summaries say a return is expected even when the tax due is nil. Ask your state tax authority whether your
            employer’s return covers you.
          </li>
          <li>
            <strong>Anyone claiming rent relief their employer did not apply:</strong> the yearly return is where you claim it,
            with your tenancy agreement or receipts.
          </li>
        </ul>

        <h2>Where you file</h2>
        <p>
          Personal income tax for residents is collected by the state where you live — for example the Lagos State Internal
          Revenue Service (LIRS) through its eTax portal, or the FCT Internal Revenue Service in Abuja. Use your state’s portal
          or office, not the federal one, unless you are told otherwise.
        </p>

        <h2>What to have ready</h2>
        <ol>
          <li>Your tax identification number.</li>
          <li>Your 2026 payslips, or your employer’s statement of pay and PAYE deducted.</li>
          <li>For self-employment: records of income and business expenses for January–December 2026.</li>
          <li>Pension statement (RSA) showing your contributions.</li>
          <li>Tenancy agreement and rent receipts if you claim rent relief.</li>
          <li>Receipts for life insurance premiums, NHF, health insurance and mortgage interest if you claim them.</li>
        </ol>

        <h2>Work out the tax first</h2>
        <p>
          Self-employed people pay on profit (income minus allowable business expenses) using the same bands as employees:
          0% on the first ₦800,000, then 15%, 18%, 21%, 23% and 25%. You can use the{" "}
          <Link href="/nigeria/paye-calculator">PAYE calculator</Link> on your yearly profit — switch it to “Yearly” and untick
          the pension box if you do not contribute.
        </p>

        <h2>If you miss the deadline</h2>
        <p>
          Late filing and late payment attract penalties and interest under the new tax administration rules. Reports describe
          fines for failing to declare income and a 30-day window to object to an assessment you disagree with. If you cannot
          file on time, contact your state tax authority before the deadline.
        </p>
      </article>

      <Sources items={[sources.ngDeadlines, sources.ngFiling, sources.ngPwcRates, sources.ngRentRelief]} />
    </div>
  );
}
