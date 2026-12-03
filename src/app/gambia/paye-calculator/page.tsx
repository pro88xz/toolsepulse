import Link from "next/link";
import type { Metadata } from "next";
import GambiaCalculator from "@/components/GambiaCalculator";
import ToolPage from "@/components/ToolPage";
import { sources } from "@/lib/site";

const path = "/gambia/paye-calculator";
const title = "Gambia PAYE Calculator 2026 — Salary After Tax in Dalasi";
const description =
  "Work out employment income tax (PAYE) and take-home pay in The Gambia: D36,000 a year tax-free, then 5% to 25%, as published by the Gambia Revenue Authority.";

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
      code="GM"
      crumbs={[
        { href: "/gambia", label: "The Gambia" },
        { href: path, label: "PAYE calculator" },
      ]}
      kicker="GRA employment income tax bands"
      title="The Gambia salary & PAYE calculator"
      lead="Enter your monthly pay to see your PAYE in each band and what you take home. Figures in dalasi."
      name="Gambia PAYE calculator"
      description={description}
      currency="GMD"
      tool={<GambiaCalculator />}
      related={[
        { href: "/gambia/salary", label: "Salary after tax table" },
        { href: "/gambia/guides/paye-explained", label: "Guide: PAYE in The Gambia explained" },
        { href: "/sierra-leone/paye-calculator", label: "Sierra Leone PAYE calculator" },
      ]}
      sources={[sources.gmGraBrochure, sources.gmGraFaq, sources.gmBudget2025]}
    >
      <h2>How PAYE is worked out</h2>
      <p>
        In The Gambia, employment income tax is charged on <strong>total employment income</strong> — salary, allowances,
        bonuses, overtime, leave pay and other payments. The GRA states that no deductions are allowed.
      </p>
      <h2>Yearly bands</h2>
      <table>
        <thead>
          <tr>
            <th>Yearly income</th>
            <th>Monthly equivalent</th>
            <th>Rate</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>D0 – D36,000</td><td>up to D3,000</td><td>0%</td></tr>
          <tr><td>D36,001 – D46,000</td><td>next D833.33</td><td>5%</td></tr>
          <tr><td>D46,001 – D56,000</td><td>next D833.33</td><td>10%</td></tr>
          <tr><td>D56,001 – D66,000</td><td>next D833.33</td><td>15%</td></tr>
          <tr><td>D66,001 – D76,000</td><td>next D833.33</td><td>20%</td></tr>
          <tr><td>Above D76,000</td><td>above D6,333.33</td><td>25%</td></tr>
        </tbody>
      </table>
      <p>
        Short cut from the GRA: for yearly income above D76,000, yearly tax = (income − D76,000) × 25% + D5,000. Employers pay
        PAYE over to the GRA by the 15th of the following month. More in{" "}
        <Link href="/gambia/guides/paye-explained">the guide</Link>.
      </p>
    </ToolPage>
  );
}
