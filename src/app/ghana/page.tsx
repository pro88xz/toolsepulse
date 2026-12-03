import Link from "next/link";
import Flag from "@/components/Flag";
import type { Metadata } from "next";
import { PageHead, SectionTitle, Sources } from "@/components/ui";
import { GuideList, ToolGrid } from "@/components/CountryHub";
import { ghanaSimple } from "@/lib/tax/ghana";
import { cedi, pct } from "@/lib/format";
import { sources } from "@/lib/site";

const title = "Ghana Tax Calculators 2026 — PAYE, SSNIT, Net Salary, VAT";
const description =
  "Free calculators for Ghana's 2026 tax rules: PAYE and SSNIT with the bands in force from 1 September 2026, salary after tax tables, and the new 20% VAT.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/ghana" },
  openGraph: { title, description, url: "/ghana" },
};

const SAMPLE = [1_500, 3_000, 5_000, 10_000, 20_000, 50_000];

export default function Page() {
  return (
    <div className="wrap">
      <PageHead
        crumbs={[{ href: "/ghana", label: "Ghana" }]}
        kicker={
          <>
            <Flag code="gh" className="mr-2" /> Act 1178 · from 1 September 2026
          </>
        }
        title="Ghana pay & tax calculators"
        lead="PAYE, SSNIT, net pay and VAT under Ghana’s 2026 rules, with the January–August rates alongside."
      />

      <div className="mt-10">
        <ToolGrid
          items={[
            { href: "/ghana/paye-calculator", label: "PAYE & SSNIT", note: "Net pay from basic salary and allowances, Sept vs Jan–Aug rates." },
            { href: "/ghana/net-to-gross-calculator", label: "Net to gross", note: "The gross salary you need for a take-home figure." },
            { href: "/ghana/salary", label: "Salary after tax", note: "Ready answers for GH₵800 to GH₵100,000 a month." },
            { href: "/ghana/bonus-overtime-tax-calculator", label: "Bonus & overtime", note: "5% bonus rate up to 15% of basic; junior staff overtime." },
            { href: "/ghana/ssnit-calculator", label: "SSNIT", note: "5.5% and 13%, and how Tier 1, NHIS and Tier 2 split it." },
            { href: "/ghana/payslip-generator", label: "Payslip generator", note: "Payslips with SSNIT and PAYE worked out. Print or PDF." },
            { href: "/ghana/vat-calculator", label: "VAT at 20%", note: "VAT, NHIL and GETFund on any amount, in or out." },
          ]}
        />
      </div>

      <section className="mt-14" aria-labelledby="glance">
        <SectionTitle kicker="At a glance" id="glance">
          Take-home pay from September 2026
        </SectionTitle>
        <div className="scroll-x">
          <table className="ledger min-w-[34rem]">
            <thead>
              <tr>
                <th scope="col" className="kicker">
                  Salary / month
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
                const { now } = ghanaSimple(g);
                return (
                  <tr key={g}>
                    <td>
                      <Link className="link" href={`/ghana/salary/${g}`}>
                        GH₵{g.toLocaleString("en")}
                      </Link>
                    </td>
                    <td className="amt">{cedi(now.payeMonthly)}</td>
                    <td className="amt font-semibold">{cedi(now.netMonthly)}</td>
                    <td className="amt">{pct(now.effectiveRate)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-ink-3">All basic salary, with 5.5% SSNIT.</p>
      </section>

      <GuideList
        items={[
          {
            href: "/ghana/guides/paye-changes-september-2026",
            label: "PAYE changes from 1 September 2026",
            note: "The new GH₵588 tax-free band, narrower middle bands, and who pays more or less.",
          },
          {
            href: "/ghana/guides/vat-changes-2026",
            label: "Ghana’s VAT changes for 2026",
            note: "20% instead of 21.9%, no COVID-19 levy, and a GH₵750,000 registration threshold.",
          },
        ]}
      />

      <Sources items={[sources.ghMercans, sources.ghAkatua, sources.ghVatKpmg]} />
    </div>
  );
}
