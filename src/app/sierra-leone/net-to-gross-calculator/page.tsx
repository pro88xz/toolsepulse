import type { Metadata } from "next";
import NetToGrossCalculator from "@/components/NetToGrossCalculator";
import ToolPage from "@/components/ToolPage";
import { sources } from "@/lib/site";

const path = "/sierra-leone/net-to-gross-calculator";
const title = "Net to Gross Salary Calculator Sierra Leone — What Gross Do I Need?";
const description =
  "Enter the take-home pay you want in new leones and see the gross salary needed in Sierra Leone after 5% NASSIT and PAYE.";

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
      code="SL"
      crumbs={[
        { href: "/sierra-leone", label: "Sierra Leone" },
        { href: path, label: "Net to gross" },
      ]}
      kicker="Salary negotiation"
      title="Net to gross salary calculator"
      lead="Know the take-home you need each month? This works backwards to the gross salary, after NASSIT and PAYE."
      name="Sierra Leone net to gross salary calculator"
      description={description}
      currency="SLE"
      tool={<NetToGrossCalculator country="sl" />}
      related={[
        { href: "/sierra-leone/paye-calculator", label: "Gross to net: PAYE calculator" },
        { href: "/sierra-leone/salary", label: "Salary after tax table" },
      ]}
      sources={[sources.slNraGuide]}
    >
      <h2>How it is worked out</h2>
      <p>
        The calculator tries gross salaries until the pay after 5% NASSIT and PAYE matches the take-home you entered. It treats
        the whole salary as basic pay. If part of your package is allowances, the first NLe 600 a month of them is tax-free, so
        the gross you need can be a little lower.
      </p>
    </ToolPage>
  );
}
