import Link from "next/link";
import type { Metadata } from "next";
import PayslipGenerator from "@/components/PayslipGenerator";
import ToolPage from "@/components/ToolPage";
import { sources } from "@/lib/site";

const path = "/ghana/payslip-generator";
const title = "Free Payslip Generator Ghana 2026 — SSNIT & PAYE Worked Out";
const description =
  "Make a payslip for a Ghanaian employee with 5.5% SSNIT and PAYE at the rates in force from 1 September 2026. Print or save as PDF. Free, no sign-up.";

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
      code="GH"
      crumbs={[
        { href: "/ghana", label: "Ghana" },
        { href: path, label: "Payslip generator" },
      ]}
      kicker="For employers and small businesses"
      title="Payslip generator"
      lead="Fill in the pay, and SSNIT and PAYE are worked out for you with the September 2026 bands. Print it or save it as a PDF."
      name="Ghana payslip generator (2026)"
      description={description}
      currency="GHS"
      tool={<PayslipGenerator country="gh" />}
      related={[
        { href: "/ghana/paye-calculator", label: "PAYE calculator" },
        { href: "/ghana/ssnit-calculator", label: "SSNIT calculator" },
        { href: "/ghana/bonus-overtime-tax-calculator", label: "Bonus & overtime tax" },
      ]}
      sources={[sources.ghMercans, sources.ghAkatua, sources.ghNpra]}
    >
      <h2>What a Ghanaian payslip should show</h2>
      <ul>
        <li>Basic salary and each allowance.</li>
        <li>Employee SSNIT at 5.5% of basic salary.</li>
        <li>PAYE income tax, worked out after SSNIT.</li>
        <li>Other deductions, such as loans or welfare dues, and the net pay.</li>
        <li>The employer’s 13% SSNIT, which is paid on top of the salary.</li>
      </ul>
      <p>
        PAYE here uses the monthly bands in force from 1 September 2026. Bonuses and junior-staff overtime are taxed differently
        — use the <Link href="/ghana/bonus-overtime-tax-calculator">bonus and overtime calculator</Link> for those. Nothing you
        type is saved.
      </p>
    </ToolPage>
  );
}
