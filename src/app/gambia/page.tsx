import Link from "next/link";
import type { Metadata } from "next";
import Flag from "@/components/Flag";
import { PageHead, SectionTitle, Sources } from "@/components/ui";
import { GuideList, ToolGrid } from "@/components/CountryHub";
import { gambiaSimple } from "@/lib/tax/gambia";
import { dalasi, moneyShort, pct } from "@/lib/format";
import { sources } from "@/lib/site";

const title = "The Gambia Salary & Tax Calculator 2026 — PAYE in Dalasi";
const description =
  "Free calculators for The Gambia: employment income tax (PAYE) and take-home pay using the Gambia Revenue Authority's bands, with salary tables and a guide.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/gambia" },
  openGraph: { title, description, url: "/gambia" },
};

const SAMPLE = [5_000, 10_000, 15_000, 25_000, 50_000, 100_000];

export default function Page() {
  return (
    <div className="wrap">
      <PageHead
        crumbs={[{ href: "/gambia", label: "The Gambia" }]}
        kicker={
          <>
            <Flag code="gm" className="mr-2" /> GRA employment income tax
          </>
        }
        title="The Gambia pay & tax calculators"
        lead="Employment income tax and take-home pay in dalasi, with every band shown."
      />
      <div className="mt-10">
        <ToolGrid
          items={[
            { href: "/gambia/paye-calculator", label: "PAYE & take-home", note: "Tax in each band and what reaches your account." },
            { href: "/gambia/salary", label: "Salary after tax", note: "Ready answers for D3,000 to D100,000 a month." },
            { href: "/gambia/guides/paye-explained", label: "PAYE explained", note: "Bands, tax-free pay, exemptions and the GRA example." },
          ]}
        />
      </div>
      <section className="mt-14" aria-labelledby="glance">
        <SectionTitle kicker="At a glance" id="glance">
          Take-home pay by salary
        </SectionTitle>
        <div className="scroll-x">
          <table className="ledger min-w-[34rem]">
            <thead>
              <tr>
                <th scope="col" className="kicker">Salary / month</th>
                <th scope="col" className="amt kicker">PAYE / month</th>
                <th scope="col" className="amt kicker">Take-home / month</th>
                <th scope="col" className="amt kicker">Tax rate</th>
              </tr>
            </thead>
            <tbody>
              {SAMPLE.map((g) => {
                const r = gambiaSimple(g);
                return (
                  <tr key={g}>
                    <td>
                      <Link className="link" href={`/gambia/salary/${g}`}>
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
        <p className="mt-3 text-xs text-ink-3">Before any pension deduction, which does not reduce PAYE.</p>
      </section>
      <GuideList
        items={[
          {
            href: "/gambia/guides/paye-explained",
            label: "PAYE in The Gambia, explained",
            note: "The D36,000 tax-free amount, the bands, what counts as income and who is exempt.",
          },
        ]}
      />
      <Sources items={[sources.gmGraBrochure, sources.gmGraFaq, sources.gmBudget2025]} />
    </div>
  );
}
