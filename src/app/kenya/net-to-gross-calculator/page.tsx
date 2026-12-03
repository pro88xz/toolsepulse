import type { Metadata } from "next";
import NetToGrossCalculator from "@/components/NetToGrossCalculator";
import ToolPage from "@/components/ToolPage";
import { sources } from "@/lib/site";

const path = "/kenya/net-to-gross-calculator";
const title = "Net to Gross Salary Calculator Kenya 2026 — What Gross Do I Need?";
const description =
  "Enter the take-home pay you want and see the gross salary needed in Kenya after NSSF, SHIF, the housing levy and PAYE.";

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
        { href: path, label: "Net to gross" },
      ]}
      kicker="Salary negotiation"
      title="Net to gross salary calculator"
      lead="Know the take-home you need each month? This works backwards to the gross salary, after NSSF, SHIF, the housing levy and PAYE."
      name="Kenya net to gross salary calculator"
      description={description}
      currency="KES"
      tool={<NetToGrossCalculator country="ke" />}
      related={[
        { href: "/kenya/paye-calculator", label: "Gross to net: PAYE calculator" },
        { href: "/kenya/salary", label: "Salary after tax table" },
      ]}
      sources={[sources.kePwcRates, sources.kePwcOther]}
    >
      <h2>How it is worked out</h2>
      <p>
        The calculator tries gross salaries until the pay after NSSF, SHIF, the housing levy and PAYE (less personal relief)
        matches the take-home you entered, to the cent. Above about KES 33,000 a month, only around KES 0.62 to 0.67 of each
        extra shilling of gross pay reaches your account, so the gross you need rises faster than the take-home.
      </p>
    </ToolPage>
  );
}
