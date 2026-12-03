import Link from "next/link";
import Flag from "@/components/Flag";
import type { Metadata } from "next";
import { PageHead, Sources } from "@/components/ui";
import { sierraLeoneSimple } from "@/lib/tax/sierraLeone";
import { leone, moneyShort, pct } from "@/lib/format";
import { SL_SALARIES } from "@/lib/salaries";
import { sources } from "@/lib/site";

const title = "Salary After Tax in Sierra Leone 2026 — Take-Home Pay Table (NLe)";
const description =
  "Monthly take-home pay in Sierra Leone for basic salaries from NLe 800 to NLe 50,000, after 5% NASSIT and PAYE.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/sierra-leone/salary" },
  openGraph: { title, description, url: "/sierra-leone/salary" },
};

export default function Page() {
  return (
    <div className="wrap">
      <PageHead
        crumbs={[
          { href: "/sierra-leone", label: "Sierra Leone" },
          { href: "/sierra-leone/salary", label: "Salary after tax" },
        ]}
        kicker={
          <>
            <Flag code="sl" className="mr-2" /> New leones
          </>
        }
        title="Salary after tax in Sierra Leone"
        lead="Take-home pay for common monthly basic salaries after NASSIT and PAYE. Select a salary for the full breakdown."
      />
      <div className="scroll-x mt-8">
        <table className="ledger min-w-[36rem]">
          <thead>
            <tr>
              <th scope="col" className="kicker">Basic / month</th>
              <th scope="col" className="amt kicker">NASSIT 5%</th>
              <th scope="col" className="amt kicker">PAYE</th>
              <th scope="col" className="amt kicker">Take-home</th>
              <th scope="col" className="amt kicker">Tax rate</th>
            </tr>
          </thead>
          <tbody>
            {SL_SALARIES.map((g) => {
              const r = sierraLeoneSimple(g);
              return (
                <tr key={g}>
                  <td>
                    <Link href={`/sierra-leone/salary/${g}`} className="link font-semibold">
                      {moneyShort("sl", g)}
                    </Link>
                  </td>
                  <td className="amt">{leone(r.nassitEmployee)}</td>
                  <td className="amt">{leone(r.payeMonthly)}</td>
                  <td className="amt font-semibold">{leone(r.netMonthly)}</td>
                  <td className="amt">{pct(r.effectiveRate)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-ink-3">Assumes the whole salary is basic pay and NASSIT applies.</p>
      <div className="mt-10 note">
        Paid partly in allowances? Use the{" "}
        <Link className="link" href="/sierra-leone/paye-calculator">
          PAYE calculator
        </Link>
        : the first NLe 600 a month of allowances is tax-free.
      </div>
      <Sources items={[sources.slNraGuide]} />
    </div>
  );
}
