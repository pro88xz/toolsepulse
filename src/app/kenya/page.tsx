import Link from "next/link";
import type { Metadata } from "next";
import Flag from "@/components/Flag";
import { PageHead, SectionTitle, Sources } from "@/components/ui";
import { GuideList, ToolGrid } from "@/components/CountryHub";
import { kenyaSimple } from "@/lib/tax/kenya";
import { kes, moneyShort, pct } from "@/lib/format";
import { sources } from "@/lib/site";

const title = "Kenya Salary & Tax Calculators 2026 — PAYE, NSSF, SHIF, Housing Levy";
const description =
  "Free calculators for Kenya: net salary after PAYE, NSSF, SHIF and the housing levy, net to gross, and salary after tax tables.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/kenya" },
  openGraph: { title, description, url: "/kenya" },
};

const SAMPLE = [30_000, 50_000, 100_000, 200_000, 500_000, 1_000_000];

export default function Page() {
  return (
    <div className="wrap">
      <PageHead
        crumbs={[{ href: "/kenya", label: "Kenya" }]}
        kicker={
          <>
            <Flag code="ke" className="mr-2" /> KRA bands · NSSF limits from 1 Feb 2026
          </>
        }
        title="Kenya pay & tax calculators"
        lead="Take-home pay after PAYE, NSSF, SHIF and the Affordable Housing Levy — with every deduction shown."
      />
      <div className="mt-10">
        <ToolGrid
          items={[
            { href: "/kenya/paye-calculator", label: "PAYE & net salary", note: "Every statutory deduction, personal relief and the employer's cost." },
            { href: "/kenya/net-to-gross-calculator", label: "Net to gross", note: "The gross salary you need for a take-home figure." },
            { href: "/kenya/salary", label: "Salary after tax", note: "Ready answers for KES 15,000 to KES 1 million a month." },
          ]}
        />
      </div>
      <section className="mt-14" aria-labelledby="glance">
        <SectionTitle kicker="At a glance" id="glance">
          Take-home pay in 2026
        </SectionTitle>
        <div className="scroll-x">
          <table className="ledger min-w-[34rem]">
            <thead>
              <tr>
                <th scope="col" className="kicker">Gross / month</th>
                <th scope="col" className="amt kicker">PAYE / month</th>
                <th scope="col" className="amt kicker">Take-home / month</th>
                <th scope="col" className="amt kicker">PAYE rate</th>
              </tr>
            </thead>
            <tbody>
              {SAMPLE.map((g) => {
                const r = kenyaSimple(g);
                return (
                  <tr key={g}>
                    <td>
                      <Link className="link" href={`/kenya/salary/${g}`}>
                        {moneyShort("ke", g)}
                      </Link>
                    </td>
                    <td className="amt">{kes(r.payeMonthly)}</td>
                    <td className="amt font-semibold">{kes(r.netMonthly)}</td>
                    <td className="amt">{pct(r.effectiveRate)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-ink-3">After NSSF, SHIF (2.75%), housing levy (1.5%) and KES 2,400 personal relief.</p>
      </section>
      <GuideList
        items={[
          {
            href: "/kenya/guides/payslip-deductions-explained",
            label: "Every deduction on a Kenyan payslip",
            note: "NSSF tiers, SHIF, the housing levy and PAYE, with a full KES 100,000 worked example.",
          },
        ]}
      />
      <Sources items={[sources.kePwcRates, sources.kePwcOther, sources.keKraPaye]} />
    </div>
  );
}
