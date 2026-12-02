import Link from "next/link";
import type { Metadata } from "next";
import PayslipGenerator from "@/components/PayslipGenerator";
import ToolPage from "@/components/ToolPage";
import { sources } from "@/lib/site";

const path = "/nigeria/payslip-generator";
const title = "Free Payslip Generator Nigeria 2026 — PAYE, Pension & NHF Worked Out";
const description =
  "Make a payslip for a Nigerian employee with PAYE, 8% pension and NHF calculated under the Nigeria Tax Act 2025. Print or save as PDF. Free, no sign-up.";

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
      code="NG"
      crumbs={[
        { href: "/nigeria", label: "Nigeria" },
        { href: path, label: "Payslip generator" },
      ]}
      kicker="For employers and small businesses"
      title="Payslip generator"
      lead="Fill in the pay, and the pension, NHF and PAYE are worked out for you under the 2026 rules. Print it or save it as a PDF."
      name="Nigeria payslip generator (2026)"
      description={description}
      currency="NGN"
      tool={<PayslipGenerator country="ng" />}
      related={[
        { href: "/nigeria/paye-calculator", label: "PAYE calculator" },
        { href: "/nigeria/pension-calculator", label: "Pension calculator" },
        { href: "/nigeria/guides/file-2026-tax-return", label: "Employer returns due 31 January 2027" },
      ]}
      sources={[sources.ngPwcRates, sources.ngPwcDeductions, sources.ngPencom]}
    >
      <h2>What a Nigerian payslip should show</h2>
      <ul>
        <li>Each part of pay: basic salary, housing, transport and any other allowances.</li>
        <li>The 8% employee pension, charged on basic + housing + transport.</li>
        <li>National Housing Fund (2.5% of basic), where the employer deducts it.</li>
        <li>PAYE income tax for the month.</li>
        <li>Any other deductions, such as a staff loan, and the net pay.</li>
      </ul>
      <h2>How PAYE is worked out here</h2>
      <p>
        The month’s pay is treated as one twelfth of the year. Pension and NHF come off first, then the Nigeria Tax Act 2025
        bands apply, and the yearly tax is divided by 12. Rent relief is not applied, because it depends on what each employee
        declares. See the <Link href="/methodology">methodology</Link>.
      </p>
      <p>Nothing you type leaves your browser. The payslip is not saved anywhere.</p>
    </ToolPage>
  );
}
