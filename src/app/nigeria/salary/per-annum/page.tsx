import Link from "next/link";
import Flag from "@/components/Flag";
import type { Metadata } from "next";
import { PageHead, Sources } from "@/components/ui";
import { nigeriaSimple } from "@/lib/tax/nigeria";
import { naira, pct } from "@/lib/format";
import { NG_ANNUAL_SALARIES } from "@/lib/salaries";
import { sources } from "@/lib/site";

const title = "Per Annum Salary After Tax in Nigeria 2026 — ₦1m to ₦100m a Year";
const description =
  "Yearly take-home pay for Nigerian salaries quoted per annum, from ₦1 million to ₦100 million, under the Nigeria Tax Act 2025.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/nigeria/salary/per-annum" },
  openGraph: { title, description, url: "/nigeria/salary/per-annum" },
};

export default function Page() {
  return (
    <div className="wrap">
      <PageHead
        crumbs={[
          { href: "/nigeria", label: "Nigeria" },
          { href: "/nigeria/salary/per-annum", label: "Per annum" },
        ]}
        kicker={
          <>
            <Flag code="ng" className="mr-2" /> 2026 rules
          </>
        }
        title="Per annum salary after tax in Nigeria"
        lead="Job offers in Nigeria are often quoted per annum. Here is what each yearly salary leaves you, per year and per month. Looking for a monthly figure? See monthly salaries."
      />
      <div className="scroll-x mt-8">
        <table className="ledger min-w-[40rem]">
          <thead>
            <tr>
              <th scope="col" className="kicker">Gross / year</th>
              <th scope="col" className="amt kicker">PAYE / year</th>
              <th scope="col" className="amt kicker">Take-home / year</th>
              <th scope="col" className="amt kicker">Take-home / month</th>
              <th scope="col" className="amt kicker">Tax rate</th>
            </tr>
          </thead>
          <tbody>
            {NG_ANNUAL_SALARIES.map((a) => {
              const { now } = nigeriaSimple(a / 12);
              return (
                <tr key={a}>
                  <td>
                    <Link href={`/nigeria/salary/per-annum/${a}`} className="link font-semibold">
                      {naira(a)}
                    </Link>
                  </td>
                  <td className="amt">{naira(now.taxAnnual)}</td>
                  <td className="amt">{naira(now.netAnnual)}</td>
                  <td className="amt font-semibold">{naira(now.netAnnual / 12)}</td>
                  <td className="amt">{pct(now.effectiveRate)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-ink-3">Assumes 8% pension on the whole salary and no rent relief or other deductions.</p>
      <p className="mt-8 text-sm">
        <Link className="link" href="/nigeria/salary">
          Monthly salaries
        </Link>{" "}
        ·{" "}
        <Link className="link" href="/nigeria/paye-calculator">
          Full PAYE calculator
        </Link>{" "}
        ·{" "}
        <Link className="link" href="/nigeria/net-to-gross-calculator">
          Net to gross calculator
        </Link>
      </p>
      <Sources items={[sources.ngPwcRates, sources.ngPwcDeductions]} />
    </div>
  );
}
