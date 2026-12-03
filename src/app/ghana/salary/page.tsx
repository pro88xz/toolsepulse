import Link from "next/link";
import Flag from "@/components/Flag";
import type { Metadata } from "next";
import { PageHead, Sources } from "@/components/ui";
import { ghanaSimple } from "@/lib/tax/ghana";
import { cedi, pct } from "@/lib/format";
import { GH_SALARIES } from "@/lib/salaries";
import { sources } from "@/lib/site";

const title = "Salary After Tax in Ghana 2026 — Net Pay Table with SSNIT & PAYE";
const description =
  "Monthly take-home pay for common Ghanaian salaries with 5.5% SSNIT and the PAYE rates in force from 1 September 2026, compared with the January–August rates.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/ghana/salary" },
  openGraph: { title, description, url: "/ghana/salary" },
};

export default function Page() {
  const rows = GH_SALARIES.map((g) => {
    const { now, before } = ghanaSimple(g);
    return { gross: g, now, change: before.payeMonthly - now.payeMonthly };
  });

  return (
    <div className="wrap">
      <PageHead
        crumbs={[
          { href: "/ghana", label: "Ghana" },
          { href: "/ghana/salary", label: "Salary after tax" },
        ]}
        kicker={
          <>
            <Flag code="gh" className="mr-2" /> Rates from 1 September 2026
          </>
        }
        title="Salary after tax in Ghana"
        lead="Net pay for common monthly salaries after SSNIT and PAYE. Select a salary for the full breakdown and the effect of allowances."
      />

      <div className="scroll-x mt-8">
        <table className="ledger min-w-[40rem]">
          <thead>
            <tr>
              <th scope="col" className="kicker">
                Salary / month
              </th>
              <th scope="col" className="amt kicker">
                SSNIT 5.5%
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
                Tax vs Jan–Aug
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.gross}>
                <td>
                  <Link href={`/ghana/salary/${r.gross}`} className="link font-semibold">
                    GH₵{r.gross.toLocaleString("en")}
                  </Link>
                </td>
                <td className="amt">{cedi(r.now.ssnitEmployee)}</td>
                <td className="amt">{cedi(r.now.payeMonthly)}</td>
                <td className="amt font-semibold">{cedi(r.now.netMonthly)}</td>
                <td className="amt">{pct(r.now.effectiveRate)}</td>
                <td className={`amt ${r.change < -0.005 ? "out" : ""}`}>
                  {Math.abs(r.change) < 0.005 ? "same" : `${r.change > 0 ? "−" : "+"}${cedi(Math.abs(r.change))}`}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-ink-3">
        Assumes the whole salary is basic pay and SSNIT applies. “Tax vs Jan–Aug” is the change in monthly PAYE since 1 September
        2026: − means you now pay less.
      </p>

      <div className="mt-10 note">
        Paid partly in allowances? Use the{" "}
        <Link className="link" href="/ghana/paye-calculator">
          full PAYE calculator
        </Link>{" "}
        and enter basic and allowances separately.
      </div>

      <Sources items={[sources.ghMercans, sources.ghAkatua]} />
    </div>
  );
}
