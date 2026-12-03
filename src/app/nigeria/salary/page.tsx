import Link from "next/link";
import Flag from "@/components/Flag";
import type { Metadata } from "next";
import { PageHead, Sources } from "@/components/ui";
import { nigeriaSimple } from "@/lib/tax/nigeria";
import { naira, pct } from "@/lib/format";
import { NG_SALARIES } from "@/lib/salaries";
import { sources } from "@/lib/site";

const title = "Salary After Tax in Nigeria 2026 — Take-Home Pay Table (₦70k to ₦10m)";
const description =
  "Monthly take-home pay for common Nigerian salaries under the Nigeria Tax Act 2025, with PAYE, 8% pension, effective tax rate and the change from 2025.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/nigeria/salary" },
  openGraph: { title, description, url: "/nigeria/salary" },
};

export default function Page() {
  const rows = NG_SALARIES.map((g) => {
    const { now, before } = nigeriaSimple(g);
    return {
      gross: g,
      pension: (now.payrollDeductions[0]?.amount ?? 0) / 12,
      tax: now.taxAnnual / 12,
      net: now.netAnnual / 12,
      rate: now.effectiveRate,
      change: (before.taxAnnual - now.taxAnnual) / 12,
    };
  });

  return (
    <div className="wrap">
      <PageHead
        crumbs={[
          { href: "/nigeria", label: "Nigeria" },
          { href: "/nigeria/salary", label: "Salary after tax" },
        ]}
        kicker={
          <>
            <Flag code="ng" className="mr-2" /> 2026 rules
          </>
        }
        title="Salary after tax in Nigeria"
        lead="Take-home pay for common monthly salaries under the Nigeria Tax Act 2025. Select a salary for the full breakdown, the tax bands and the effect of rent relief."
      />

      <div className="scroll-x mt-8">
        <table className="ledger min-w-[40rem]">
          <thead>
            <tr>
              <th scope="col" className="kicker">
                Gross / month
              </th>
              <th scope="col" className="amt kicker">
                Pension 8%
              </th>
              <th scope="col" className="amt kicker">
                PAYE
              </th>
              <th scope="col" className="amt kicker">
                Take-home
              </th>
              <th scope="col" className="amt kicker">
                Tax rate
              </th>
              <th scope="col" className="amt kicker">
                Tax vs 2025
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.gross}>
                <td>
                  <Link href={`/nigeria/salary/${r.gross}`} className="link font-semibold">
                    {naira(r.gross)}
                  </Link>
                </td>
                <td className="amt">{naira(r.pension)}</td>
                <td className="amt">{naira(r.tax)}</td>
                <td className="amt font-semibold">{naira(r.net)}</td>
                <td className="amt">{pct(r.rate)}</td>
                <td className={`amt ${r.change < -0.5 ? "out" : ""}`}>
                  {Math.abs(r.change) < 0.5 ? "same" : `${r.change > 0 ? "−" : "+"}${naira(Math.abs(r.change))}`}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-ink-3">
        Assumes 8% pension on the whole salary and no rent relief or other deductions. “Tax vs 2025” is the change in monthly
        PAYE: − means you pay less than under the old rules.
      </p>

      <div className="mt-10 note">
        Have rent, NHF or health insurance deductions? Use the{" "}
        <Link className="link" href="/nigeria/paye-calculator">
          full PAYE calculator
        </Link>{" "}
        for your exact figure.
      </div>

      <Sources items={[sources.ngPwcRates, sources.ngPwcDeductions]} />
    </div>
  );
}
