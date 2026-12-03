import Link from "next/link";
import type { Metadata } from "next";
import KenyaCalculator from "@/components/KenyaCalculator";
import ToolPage from "@/components/ToolPage";
import { sources } from "@/lib/site";

const path = "/kenya/paye-calculator";
const title = "Kenya PAYE Calculator 2026 — Net Salary After NSSF, SHIF & Housing Levy";
const description =
  "Work out your take-home pay in Kenya with the KRA PAYE bands, KES 2,400 personal relief, SHIF at 2.75%, the 1.5% housing levy and NSSF at the February 2026 limits.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path },
};

export default function Page() {
  return (
    <ToolPage
      path={path}
      code="KE"
      crumbs={[
        { href: "/kenya", label: "Kenya" },
        { href: path, label: "PAYE calculator" },
      ]}
      kicker="KRA bands · NSSF limits from 1 Feb 2026"
      title="Kenya salary & PAYE calculator"
      lead="Enter your gross monthly pay to see NSSF, SHIF, the housing levy, your PAYE after personal relief, and what you take home."
      name="Kenya PAYE and net salary calculator (2026)"
      description={description}
      currency="KES"
      tool={<KenyaCalculator />}
      related={[
        { href: "/kenya/salary", label: "Salary after tax table" },
        { href: "/kenya/net-to-gross-calculator", label: "Net to gross calculator" },
        { href: "/kenya/guides/payslip-deductions-explained", label: "Guide: every deduction on a Kenyan payslip" },
      ]}
      sources={[sources.keKraPaye, sources.kePwcRates, sources.kePwcOther, sources.kePwcDeductions]}
    >
      <h2>How PAYE is worked out</h2>
      <ol>
        <li>
          <strong>Take off NSSF</strong> — 6% of pay up to KES 9,000 (Tier I) plus 6% of pay between KES 9,000 and KES 108,000
          (Tier II). At most KES 6,480 a month.
        </li>
        <li>
          <strong>Take off SHIF</strong> — 2.75% of gross pay, at least KES 300.
        </li>
        <li>
          <strong>Take off the Affordable Housing Levy</strong> — 1.5% of gross pay.
        </li>
        <li>
          <strong>Apply the monthly bands</strong> to what is left (taxable pay), then subtract personal relief of KES 2,400.
        </li>
      </ol>
      <h2>Monthly PAYE bands</h2>
      <table>
        <thead>
          <tr>
            <th>Monthly taxable pay</th>
            <th>Rate</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>First KES 24,000</td><td>10%</td></tr>
          <tr><td>KES 24,001 – 32,333</td><td>25%</td></tr>
          <tr><td>KES 32,334 – 500,000</td><td>30%</td></tr>
          <tr><td>KES 500,001 – 800,000</td><td>32.5%</td></tr>
          <tr><td>Above KES 800,000</td><td>35%</td></tr>
        </tbody>
      </table>
      <p>
        Since the Tax Laws (Amendment) Act 2024, SHIF and the housing levy are deducted before PAYE, and the old housing
        relief was removed. The Finance Acts 2025 and 2026 did not change the bands. Read{" "}
        <Link href="/kenya/guides/payslip-deductions-explained">every deduction explained</Link>.
      </p>
    </ToolPage>
  );
}
