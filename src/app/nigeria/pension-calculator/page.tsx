import type { Metadata } from "next";
import PensionCalculator from "@/components/PensionCalculator";
import ToolPage from "@/components/ToolPage";
import { sources } from "@/lib/site";

const path = "/nigeria/pension-calculator";
const title = "Pension Contribution Calculator Nigeria 2026 — 8% Employee, 10% Employer";
const description =
  "See how much goes into your RSA each month under the Pension Reform Act 2014 — your 8%, your employer's 10% — and how much PAYE your pension saves you.";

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
        { href: path, label: "Pension calculator" },
      ]}
      kicker="Contributory pension scheme"
      title="Pension contribution calculator"
      lead="Enter your basic, housing and transport pay to see your contribution, your employer's, and the tax your pension saves you."
      name="Nigeria pension contribution calculator"
      description={description}
      currency="NGN"
      tool={<PensionCalculator />}
      related={[
        { href: "/nigeria/paye-calculator", label: "PAYE calculator" },
        { href: "/nigeria/payslip-generator", label: "Payslip generator" },
        { href: "/nigeria/freelancer-tax-calculator", label: "Self-employed? Freelancer calculator" },
      ]}
      sources={[sources.ngPencom, sources.ngPwcDeductions]}
    >
      <h2>The rules</h2>
      <ul>
        <li>
          Under the Pension Reform Act 2014, employees contribute at least <strong>8%</strong> and employers at least{" "}
          <strong>10%</strong> of monthly emoluments.
        </li>
        <li>Monthly emoluments for this purpose are basic salary, housing allowance and transport allowance.</li>
        <li>Both contributions go into your Retirement Savings Account (RSA) with your Pension Fund Administrator.</li>
        <li>Your contribution is deducted before PAYE, so it lowers your tax.</li>
      </ul>
      <h2>Can I or my employer pay more?</h2>
      <p>
        Yes. The rates are minimums, and some employers pay more. Change the percentages to match your contract. The totals
        over time shown here are before investment returns, which your PFA reports on your statement.
      </p>
    </ToolPage>
  );
}
