import Link from "next/link";
import Flag from "@/components/Flag";
import type { Metadata } from "next";
import { PageHead, SectionTitle, Sources } from "@/components/ui";
import { GuideList, ToolGrid } from "@/components/CountryHub";
import { sierraLeoneSimple } from "@/lib/tax/sierraLeone";
import { leone, moneyShort, pct } from "@/lib/format";
import { sources } from "@/lib/site";

const title = "Sierra Leone Salary & Tax Calculators 2026 — PAYE, NASSIT, Take-Home Pay";
const description =
  "Free calculators for Sierra Leone: PAYE and NASSIT on your salary in new leones, net to gross, and salary after tax tables.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/sierra-leone" },
  openGraph: { title, description, url: "/sierra-leone" },
};

const SAMPLE = [1_000, 2_000, 3_000, 5_000, 10_000, 20_000];

export default function Page() {
  return (
    <div className="wrap">
      <PageHead
        crumbs={[{ href: "/sierra-leone", label: "Sierra Leone" }]}
        kicker={
          <>
            <Flag code="sl" className="mr-2" /> New leones · NRA bands
          </>
        }
        title="Sierra Leone pay & tax calculators"
        lead="PAYE, NASSIT and take-home pay in Sierra Leone, worked out the way the National Revenue Authority does it."
      />
      <div className="mt-10">
        <ToolGrid
          items={[
            { href: "/sierra-leone/paye-calculator", label: "PAYE & NASSIT", note: "Take-home pay from basic salary, allowances and other pay." },
            { href: "/sierra-leone/salary", label: "Salary after tax", note: "Ready answers for NLe 800 to NLe 50,000 a month." },
            { href: "/sierra-leone/net-to-gross-calculator", label: "Net to gross", note: "The gross salary you need for a take-home figure." },
          ]}
        />
      </div>
      <section className="mt-14" aria-labelledby="glance">
        <SectionTitle kicker="At a glance" id="glance">
          Take-home pay by basic salary
        </SectionTitle>
        <div className="scroll-x">
          <table className="ledger min-w-[34rem]">
            <thead>
              <tr>
                <th scope="col" className="kicker">Basic / month</th>
                <th scope="col" className="amt kicker">PAYE / month</th>
                <th scope="col" className="amt kicker">Take-home / month</th>
                <th scope="col" className="amt kicker">Tax rate</th>
              </tr>
            </thead>
            <tbody>
              {SAMPLE.map((g) => {
                const r = sierraLeoneSimple(g);
                return (
                  <tr key={g}>
                    <td>
                      <Link className="link" href={`/sierra-leone/salary/${g}`}>
                        {moneyShort("sl", g)}
                      </Link>
                    </td>
                    <td className="amt">{leone(r.payeMonthly)}</td>
                    <td className="amt font-semibold">{leone(r.netMonthly)}</td>
                    <td className="amt">{pct(r.effectiveRate)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-ink-3">All basic salary, with 5% NASSIT.</p>
      </section>
      <GuideList
        items={[
          {
            href: "/sierra-leone/guides/paye-and-nassit-explained",
            label: "PAYE and NASSIT explained",
            note: "The bands in new leones, the NLe 600 tax-free allowance, leave allowance and a worked example.",
          },
        ]}
      />
      <Sources items={[sources.slNraGuide, sources.slFinanceAct2025]} />
    </div>
  );
}
