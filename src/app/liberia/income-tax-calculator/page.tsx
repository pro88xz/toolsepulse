import type { Metadata } from "next";
import LiberiaCalculator from "@/components/LiberiaCalculator";
import ToolPage from "@/components/ToolPage";
import { sources } from "@/lib/site";

const path = "/liberia/income-tax-calculator";
const title = "Liberia Income Tax Calculator 2026 — Salary After Tax in USD or LRD";
const description =
  "Calculate income tax and take-home pay in Liberia for a salary in US or Liberian dollars, using the resident tax bands (0%, 5%, 15%, 25%) and NASSCORP.";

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
      code="LR"
      crumbs={[
        { href: "/liberia", label: "Liberia" },
        { href: path, label: "Income tax calculator" },
      ]}
      kicker="Resident individuals"
      title="Liberia income tax calculator"
      lead="Enter your monthly salary in US or Liberian dollars to see your income tax, NASSCORP and take-home pay."
      name="Liberia income tax calculator"
      description={description}
      currency="LRD"
      tool={<LiberiaCalculator />}
      related={[
        { href: "/liberia", label: "Liberia tax bands" },
        { href: "/sierra-leone/paye-calculator", label: "Sierra Leone PAYE calculator" },
        { href: "/ghana/paye-calculator", label: "Ghana PAYE calculator" },
      ]}
      sources={[sources.lrIncomeTax, sources.lrNasscorp]}
    >
      <h2>How it is worked out</h2>
      <ol>
        <li>Your monthly salary is turned into a yearly figure in Liberian dollars, using your exchange rate if you are paid in US dollars.</li>
        <li>
          The resident bands apply: the first L$70,000 is tax-free, the next L$130,000 is taxed at 5%, the next L$600,000 at
          15%, and everything above L$800,000 at 25%.
        </li>
        <li>The yearly tax is divided by 12 and converted back to your salary currency.</li>
      </ol>
      <h2>About NASSCORP</h2>
      <p>
        Employees contribute to NASSCORP, Liberia’s social security scheme, and employers pay more on top. The most widely
        published employee rate is 4%, which we use by default, but published figures vary, so the rate is editable — copy it
        from your payslip. We have not confirmed whether the employee contribution reduces taxable income, so the calculator does
        not deduct it before tax.
      </p>
      <h2>Exchange rate</h2>
      <p>
        Because tax is charged in Liberian dollars, the exchange rate matters for anyone paid in US dollars. Use the rate your
        employer applies on payroll. Small differences in the rate move the result only slightly.
      </p>
    </ToolPage>
  );
}
