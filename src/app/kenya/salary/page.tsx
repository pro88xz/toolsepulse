import Link from "next/link";
import type { Metadata } from "next";
import Flag from "@/components/Flag";
import { PageHead, Sources } from "@/components/ui";
import { kenyaSimple } from "@/lib/tax/kenya";
import { kes, moneyShort, pct } from "@/lib/format";
import { KE_SALARIES } from "@/lib/salaries";
import { sources } from "@/lib/site";

const title = "Salary After Tax in Kenya 2026 — Net Pay Table (KES 15,000 to KES 1m)";
const description =
  "Monthly take-home pay in Kenya after NSSF, SHIF, the housing levy and PAYE, for gross salaries from KES 15,000 to KES 1,000,000.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/kenya/salary" },
  openGraph: { title, description, url: "/kenya/salary" },
};

export default function Page() {
  return (
    <div className="wrap">
      <PageHead
        crumbs={[
          { href: "/kenya", label: "Kenya" },
          { href: "/kenya/salary", label: "Salary after tax" },
        ]}
        kicker={
          <>
            <Flag code="ke" className="mr-2" /> NSSF limits from 1 Feb 2026
          </>
        }
        title="Salary after tax in Kenya"
        lead="Net pay for common monthly salaries after every statutory deduction. Select a salary for the full payslip breakdown."
      />
      <div className="scroll-x mt-8">
        <table className="ledger min-w-[44rem]">
          <thead>
            <tr>
              <th scope="col" className="kicker">Gross / month</th>
              <th scope="col" className="amt kicker">NSSF</th>
              <th scope="col" className="amt kicker">SHIF + levy</th>
              <th scope="col" className="amt kicker">PAYE</th>
              <th scope="col" className="amt kicker">Take-home</th>
              <th scope="col" className="amt kicker">PAYE rate</th>
            </tr>
          </thead>
          <tbody>
            {KE_SALARIES.map((g) => {
              const r = kenyaSimple(g);
              return (
                <tr key={g}>
                  <td>
                    <Link href={`/kenya/salary/${g}`} className="link font-semibold">
                      {moneyShort("ke", g)}
                    </Link>
                  </td>
                  <td className="amt">{kes(r.nssf)}</td>
                  <td className="amt">{kes(r.shif + r.housingLevy)}</td>
                  <td className="amt">{kes(r.payeMonthly)}</td>
                  <td className="amt font-semibold">{kes(r.netMonthly)}</td>
                  <td className="amt">{pct(r.effectiveRate)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-ink-3">SHIF 2.75%, housing levy 1.5%, NSSF Tier I and II, KES 2,400 personal relief.</p>
      <Sources items={[sources.kePwcRates, sources.kePwcOther, sources.keKraPaye]} />
    </div>
  );
}
