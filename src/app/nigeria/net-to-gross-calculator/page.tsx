import type { Metadata } from "next";
import NetToGrossCalculator from "@/components/NetToGrossCalculator";
import ToolPage from "@/components/ToolPage";
import { sources } from "@/lib/site";

const path = "/nigeria/net-to-gross-calculator";
const title = "Net to Gross Salary Calculator Nigeria 2026 — What Gross Do I Need?";
const description =
  "Enter the take-home pay you want and see the gross salary to ask for in Nigeria, after 8% pension and PAYE under the Nigeria Tax Act 2025.";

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
        { href: path, label: "Net to gross" },
      ]}
      kicker="Salary negotiation · 2026 rules"
      title="Net to gross salary calculator"
      lead="Know the take-home you need? This works backwards to the gross salary to ask for, after pension and PAYE."
      name="Nigeria net to gross salary calculator (2026)"
      description={description}
      currency="NGN"
      tool={<NetToGrossCalculator country="ng" />}
      related={[
        { href: "/nigeria/paye-calculator", label: "Gross to net: PAYE calculator" },
        { href: "/nigeria/salary/per-annum", label: "Per annum salaries after tax" },
        { href: "/nigeria/payslip-generator", label: "Payslip generator" },
      ]}
      sources={[sources.ngPwcRates, sources.ngPwcDeductions]}
    >
      <h2>Why this matters in a job offer</h2>
      <p>
        Offers in Nigeria are usually quoted as gross pay, often per annum, while your budget runs on what reaches your account.
        Ask for the gross that gives you the take-home you need. Then check the breakdown: does the offer include housing and
        transport allowances, and does the employer run a pension scheme?
      </p>
      <h2>How it is worked out</h2>
      <p>
        The calculator tries gross salaries until the take-home after 8% pension and PAYE matches the figure you entered, to
        the kobo. Rent relief would lower your tax further, so if you pay rent the gross you need is slightly lower. Use the{" "}
        <a href="/nigeria/paye-calculator">PAYE calculator</a> to check a specific offer with all your reliefs.
      </p>
    </ToolPage>
  );
}
