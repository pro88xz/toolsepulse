import type { Metadata } from "next";
import SsnitCalculator from "@/components/SsnitCalculator";
import ToolPage from "@/components/ToolPage";
import { sources } from "@/lib/site";

const path = "/ghana/ssnit-calculator";
const title = "SSNIT Contribution Calculator Ghana 2026 — 5.5%, 13%, Tier 1 & Tier 2";
const description =
  "See your SSNIT contribution, your employer's, and how the 18.5% is split between Tier 1, NHIS and Tier 2 — plus how much PAYE your SSNIT saves.";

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
        { href: path, label: "SSNIT calculator" },
      ]}
      kicker="Three-tier pension scheme"
      title="SSNIT contribution calculator"
      lead="Enter your basic salary to see what you and your employer pay, where each part goes, and the tax your SSNIT saves you."
      name="Ghana SSNIT contribution calculator"
      description={description}
      currency="GHS"
      tool={<SsnitCalculator />}
      related={[
        { href: "/ghana/paye-calculator", label: "PAYE calculator" },
        { href: "/ghana/payslip-generator", label: "Payslip generator" },
        { href: "/ghana/net-to-gross-calculator", label: "Net to gross calculator" },
      ]}
      sources={[sources.ghNpra, sources.ghAkatua]}
    >
      <h2>How SSNIT contributions work</h2>
      <ul>
        <li>
          The total is <strong>18.5% of basic salary</strong>: 5.5% from you, deducted from your pay, and 13% from your employer.
        </li>
        <li>
          <strong>Tier 1</strong> gets 13.5% and is managed by SSNIT. Of that, 2.5% goes to the National Health Insurance Scheme
          and 11% funds your basic pension.
        </li>
        <li>
          <strong>Tier 2</strong> gets 5% and goes into an occupational pension account run by a private trustee, usually paid as
          a lump sum.
        </li>
        <li>SSNIT is charged on basic salary only. Allowances are not included.</li>
        <li>Your 5.5% comes off before PAYE, so it lowers your tax.</li>
      </ul>
      <h2>Tier 3</h2>
      <p>
        Tier 3 is voluntary: you or your employer can pay extra into a personal or provident fund, with tax relief up to a
        limit. It is not included in this calculator.
      </p>
    </ToolPage>
  );
}
