import Link from "next/link";
import type { Metadata } from "next";
import SierraLeoneCalculator from "@/components/SierraLeoneCalculator";
import ToolPage from "@/components/ToolPage";
import { bandEdges } from "@/lib/tax/bands";
import { SL_BANDS } from "@/lib/tax/sierraLeone";
import { leone, pct } from "@/lib/format";
import { sources } from "@/lib/site";

const path = "/sierra-leone/paye-calculator";
const title = "Sierra Leone PAYE Calculator 2026 — Salary After Tax & NASSIT (New Leones)";
const description =
  "Work out your take-home pay in Sierra Leone: PAYE bands of 0% to 30%, NASSIT at 5% of basic salary, and the NLe 600 tax-free allowance. Figures in new leones.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path },
};

export default function Page() {
  const bands = bandEdges(SL_BANDS);
  return (
    <ToolPage
      path={path}
      code="SL"
      crumbs={[
        { href: "/sierra-leone", label: "Sierra Leone" },
        { href: path, label: "PAYE calculator" },
      ]}
      kicker="Income Tax Act 2000, as amended"
      title="Sierra Leone salary, PAYE & NASSIT calculator"
      lead="Enter your basic salary and allowances to see your NASSIT, your PAYE in each band, and what you take home. All figures in new leones (NLe)."
      name="Sierra Leone PAYE and NASSIT calculator"
      description={description}
      currency="SLE"
      tool={<SierraLeoneCalculator />}
      related={[
        { href: "/sierra-leone/salary", label: "Salary after tax table" },
        { href: "/sierra-leone/net-to-gross-calculator", label: "Net to gross calculator" },
        { href: "/sierra-leone/guides/paye-and-nassit-explained", label: "Guide: PAYE and NASSIT explained" },
      ]}
      sources={[sources.slNraGuide, sources.slFinanceAct2025]}
    >
      <h2>How PAYE is worked out</h2>
      <ol>
        <li>
          <strong>Take NASSIT off basic salary</strong> — 5% of basic.
        </li>
        <li>
          <strong>Add allowances</strong>, minus the first {leone(600)} a month, which is tax-free.
        </li>
        <li>
          <strong>Add other pay</strong> such as bonus and overtime in full.
        </li>
        <li>
          <strong>Apply the monthly bands</strong> below to the total (chargeable income).
        </li>
      </ol>
      <h2>Monthly PAYE bands</h2>
      <table>
        <thead>
          <tr>
            <th>Monthly chargeable income</th>
            <th>Rate</th>
          </tr>
        </thead>
        <tbody>
          {bands.map((b, i) => (
            <tr key={i}>
              <td>{Number.isFinite(b.to) ? `${i === 0 ? "First" : "Next"} ${leone(b.width)}` : `Above ${leone(b.from)}`}</td>
              <td>{pct(b.rate)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        These are the bands published by the National Revenue Authority, converted to new leones (Le 1,000 = NLe 1). The Finance
        Act 2025 did not change them. Non-residents pay a flat 25%. Leave allowance above one month’s basic salary is taxed in
        the month it is paid. See <Link href="/sierra-leone/guides/paye-and-nassit-explained">the full guide</Link>.
      </p>
    </ToolPage>
  );
}
