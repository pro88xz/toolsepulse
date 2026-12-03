import Link from "next/link";
import type { Metadata } from "next";
import Flag from "@/components/Flag";
import { PageHead, Sources } from "@/components/ui";
import { gambiaSimple } from "@/lib/tax/gambia";
import { dalasi, moneyShort, pct } from "@/lib/format";
import { GM_SALARIES } from "@/lib/salaries";
import { sources } from "@/lib/site";

const title = "Salary After Tax in The Gambia 2026 — PAYE Table in Dalasi";
const description = "Monthly PAYE and take-home pay in The Gambia for salaries from D3,000 to D100,000, using the GRA's bands.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/gambia/salary" },
  openGraph: { title, description, url: "/gambia/salary" },
};

export default function Page() {
  return (
    <div className="wrap">
      <PageHead
        crumbs={[
          { href: "/gambia", label: "The Gambia" },
          { href: "/gambia/salary", label: "Salary after tax" },
        ]}
        kicker={
          <>
            <Flag code="gm" className="mr-2" /> Dalasi
          </>
        }
        title="Salary after tax in The Gambia"
        lead="PAYE and take-home pay for common monthly salaries. Select a salary for the full breakdown."
      />
      <div className="scroll-x mt-8">
        <table className="ledger min-w-[34rem]">
          <thead>
            <tr>
              <th scope="col" className="kicker">Salary / month</th>
              <th scope="col" className="amt kicker">PAYE / month</th>
              <th scope="col" className="amt kicker">Take-home</th>
              <th scope="col" className="amt kicker">Tax rate</th>
            </tr>
          </thead>
          <tbody>
            {GM_SALARIES.map((g) => {
              const r = gambiaSimple(g);
              return (
                <tr key={g}>
                  <td>
                    <Link href={`/gambia/salary/${g}`} className="link font-semibold">
                      {moneyShort("gm", g)}
                    </Link>
                  </td>
                  <td className="amt">{dalasi(r.payeMonthly)}</td>
                  <td className="amt font-semibold">{dalasi(r.netMonthly)}</td>
                  <td className="amt">{pct(r.effectiveRate)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-ink-3">Before any pension or social security deduction, which does not reduce PAYE.</p>
      <Sources items={[sources.gmGraBrochure, sources.gmGraFaq]} />
    </div>
  );
}
