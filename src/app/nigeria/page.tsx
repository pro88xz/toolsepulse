import Link from "next/link";
import Flag from "@/components/Flag";
import type { Metadata } from "next";
import { PageHead, SectionTitle, Sources } from "@/components/ui";
import { GuideList, ToolGrid } from "@/components/CountryHub";
import { nigeriaSimple } from "@/lib/tax/nigeria";
import { naira, pct } from "@/lib/format";
import { sources } from "@/lib/site";

const title = "Nigeria Tax Calculators 2026 — PAYE, Salary After Tax, VAT";
const description =
  "Free calculators for Nigeria's 2026 tax rules: PAYE and take-home pay under the Nigeria Tax Act 2025, salary after tax tables, and 7.5% VAT.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/nigeria" },
  openGraph: { title, description, url: "/nigeria" },
};

const SAMPLE = [70_000, 150_000, 300_000, 500_000, 1_000_000, 2_000_000];

export default function Page() {
  return (
    <div className="wrap">
      <PageHead
        crumbs={[{ href: "/nigeria", label: "Nigeria" }]}
        kicker={
          <>
            <Flag code="ng" className="mr-2" /> Nigeria Tax Act 2025 · in force 1 January 2026
          </>
        }
        title="Nigeria pay & tax calculators"
        lead="PAYE, take-home pay and VAT under the rules that started on 1 January 2026 — with the 2025 figures alongside so you can see what changed."
      />

      <div className="mt-10">
        <ToolGrid
          items={[
            { href: "/nigeria/paye-calculator", label: "PAYE & salary", note: "Take-home pay with pension, NHF, NHIA and rent relief. Old vs new rules." },
            { href: "/nigeria/freelancer-tax-calculator", label: "Freelancer tax", note: "Self-employed or paid in dollars: tax on your profit and what to set aside." },
            { href: "/nigeria/net-to-gross-calculator", label: "Net to gross", note: "The gross salary to ask for to take home a given amount." },
            { href: "/nigeria/salary", label: "Salary after tax", note: "Ready answers for ₦70,000 to ₦10 million a month." },
            { href: "/nigeria/salary/per-annum", label: "Per annum salaries", note: "Job offer quoted yearly? ₦1m to ₦100m a year." },
            { href: "/nigeria/payslip-generator", label: "Payslip generator", note: "Payslips with PAYE, pension and NHF worked out. Print or PDF." },
            { href: "/nigeria/pension-calculator", label: "Pension", note: "Your 8%, your employer's 10%, and the tax it saves you." },
            { href: "/nigeria/vat-calculator", label: "VAT at 7.5%", note: "Add VAT to a price, or take it out of a total." },
          ]}
        />
      </div>

      <section className="mt-14" aria-labelledby="glance">
        <SectionTitle kicker="At a glance" id="glance">
          Take-home pay in 2026
        </SectionTitle>
        <div className="scroll-x">
          <table className="ledger min-w-[34rem]">
            <thead>
              <tr>
                <th scope="col" className="kicker">
                  Gross / month
                </th>
                <th scope="col" className="amt kicker">
                  PAYE / month
                </th>
                <th scope="col" className="amt kicker">
                  Take-home / month
                </th>
                <th scope="col" className="amt kicker">
                  Tax rate
                </th>
              </tr>
            </thead>
            <tbody>
              {SAMPLE.map((g) => {
                const { now } = nigeriaSimple(g);
                return (
                  <tr key={g}>
                    <td>
                      <Link className="link" href={`/nigeria/salary/${g}`}>
                        {naira(g)}
                      </Link>
                    </td>
                    <td className="amt">{naira(now.taxAnnual / 12)}</td>
                    <td className="amt font-semibold">{naira(now.netAnnual / 12)}</td>
                    <td className="amt">{pct(now.effectiveRate)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-ink-3">With 8% pension, no other deductions.</p>
      </section>

      <GuideList
        items={[
          {
            href: "/nigeria/guides/tax-act-2025-what-changed",
            label: "What the Nigeria Tax Act 2025 changed",
            note: "New bands, no CRA, new rent relief, and who pays more or less.",
          },
          {
            href: "/nigeria/guides/freelancer-remote-worker-tax",
            label: "Tax for freelancers and remote workers",
            note: "Paid by clients or in dollars? What counts as income, what you can deduct, and worked examples.",
          },
          {
            href: "/nigeria/guides/file-2026-tax-return",
            label: "Filing your 2026 tax return",
            note: "Employers by 31 January 2027, individuals by 31 March 2027. What to prepare and where to file.",
          },
        ]}
      />

      <Sources items={[sources.ngPwcRates, sources.ngEyAct, sources.ngDeadlines]} />
    </div>
  );
}
