import Link from "next/link";
import Flag from "@/components/Flag";
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { PageHead, Sources } from "@/components/ui";
import { nigeriaSelfEmployed } from "@/lib/tax/nigeria";
import { naira, pct } from "@/lib/format";
import { site, sources } from "@/lib/site";

const path = "/nigeria/guides/freelancer-remote-worker-tax";
const title = "Tax for Freelancers and Remote Workers in Nigeria (2026 Rules)";
const description =
  "How freelancers, remote workers paid in dollars, creators and sole traders are taxed under the Nigeria Tax Act 2025: what counts as income, what you can deduct, worked examples and filing.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, type: "article" },
};

const EXAMPLES = [
  { label: "Graphic designer", income: 3_600_000, expenses: 400_000 },
  { label: "Software developer paid in dollars", income: 24_000_000, expenses: 1_800_000 },
  { label: "Content creator", income: 9_000_000, expenses: 2_500_000 },
];

export default function Page() {
  const rows = EXAMPLES.map((e) => ({ ...e, r: nigeriaSelfEmployed({ incomeAnnual: e.income, expensesAnnual: e.expenses }) }));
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
          { href: path, label: "Freelancer & remote worker tax" },
        ]}
        kicker={
          <>
            <Flag code="ng" className="mr-2" /> Guide
          </>
        }
        title="Tax for freelancers and remote workers in Nigeria"
        lead="If no employer runs PAYE for you, you work out, declare and pay your own income tax. Here is how it works under the 2026 rules."
      />
      <article className="prose mt-10">
        <h2>Who this is for</h2>
        <ul>
          <li>Freelancers on Upwork, Fiverr and similar platforms, or with direct clients.</li>
          <li>Remote workers employed by foreign companies who are not on a Nigerian payroll.</li>
          <li>Creators and influencers earning from brand deals, ads or subscriptions.</li>
          <li>Sole traders and professionals working for themselves.</li>
        </ul>

        <h2>What you pay tax on</h2>
        <p>
          You pay personal income tax on your <strong>profit</strong>: income from the work minus the expenses of earning it.
          The Nigeria Tax Act 2025 bands apply, the same as for employees: the first ₦800,000 of taxable income at 0%, then 15%,
          18%, 21%, 23% and 25%.
        </p>

        <h2>Worked examples</h2>
        <p>Yearly figures, with no pension, insurance or rent relief claimed:</p>
        <div className="scroll-x">
          <table>
            <thead>
              <tr>
                <th>Example</th>
                <th>Income</th>
                <th>Expenses</th>
                <th>Tax</th>
                <th>Tax on profit</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((e) => (
                <tr key={e.label}>
                  <td>{e.label}</td>
                  <td>{naira(e.income)}</td>
                  <td>{naira(e.expenses)}</td>
                  <td>{naira(e.r.taxAnnual)}</td>
                  <td>{pct(e.r.effectiveRate)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Try your own numbers in the <Link href="/nigeria/freelancer-tax-calculator">freelancer tax calculator</Link>, which also
          handles income in dollars and reliefs.
        </p>

        <h2>Income paid in dollars</h2>
        <p>
          If you live in Nigeria, income from foreign clients or employers is part of your taxable income. Convert it to naira
          and keep the evidence: platform statements, invoices and bank or domiciliary account records.
        </p>

        <h2>What you can deduct</h2>
        <ul>
          <li>Business expenses incurred wholly, exclusively, necessarily and reasonably for the work.</li>
          <li>Pension contributions, National Housing Fund, health insurance (NHIA) and life insurance premiums.</li>
          <li>Interest on a mortgage for the home you live in.</li>
          <li>Rent relief: 20% of the rent you pay for your home, up to ₦500,000 a year.</li>
        </ul>
        <p>There is no standard deduction, so keep receipts for everything you claim.</p>

        <h2>Filing and paying</h2>
        <p>
          Declare your 2026 income to the tax authority of the state you live in by <strong>31 March 2027</strong>. The new law
          brings penalties for failing to declare income, so file even if you think little or no tax is due. Step-by-step:{" "}
          <Link href="/nigeria/guides/file-2026-tax-return">filing your 2026 return</Link>.
        </p>
      </article>
      <Sources items={[sources.ngPwcRates, sources.ngPwcDeductions, sources.ngFreelancers, sources.ngFiling]} />
    </div>
  );
}
