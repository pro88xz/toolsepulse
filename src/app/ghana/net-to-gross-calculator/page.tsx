import Link from "next/link";
import type { Metadata } from "next";
import NetToGrossCalculator from "@/components/NetToGrossCalculator";
import ToolPage from "@/components/ToolPage";
import { sources } from "@/lib/site";

const path = "/ghana/net-to-gross-calculator";
const title = "Net to Gross Salary Calculator Ghana 2026 — What Gross Do I Need?";
const description =
  "Enter the take-home pay you want and see the gross salary needed in Ghana after 5.5% SSNIT and PAYE at the rates in force from 1 September 2026.";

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
        { href: path, label: "Net to gross" },
      ]}
      kicker="Salary negotiation · Sept 2026 rates"
      title="Net to gross salary calculator"
      lead="Know the take-home you need each month? This works backwards to the gross salary, after SSNIT and PAYE."
      name="Ghana net to gross salary calculator (2026)"
      description={description}
      currency="GHS"
      tool={<NetToGrossCalculator country="gh" />}
      related={[
        { href: "/ghana/paye-calculator", label: "Gross to net: PAYE calculator" },
        { href: "/ghana/ssnit-calculator", label: "SSNIT calculator" },
        { href: "/ghana/payslip-generator", label: "Payslip generator" },
      ]}
      sources={[sources.ghMercans, sources.ghAkatua]}
    >
      <h2>How it is worked out</h2>
      <p>
        The calculator tries gross salaries until the pay after 5.5% SSNIT and PAYE matches the take-home you entered, to the
        pesewa. It treats the whole salary as basic pay. If part of your package is allowances, SSNIT is lower and PAYE a little
        higher — check the exact split in the <Link href="/ghana/paye-calculator">PAYE calculator</Link>.
      </p>
    </ToolPage>
  );
}
