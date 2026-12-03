import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Flag from "@/components/Flag";
import GambiaCalculator from "@/components/GambiaCalculator";
import { BandTable, PageHead, SectionTitle, Sources } from "@/components/ui";
import { LedgerTable } from "@/components/ledger";
import { gambiaSimple } from "@/lib/tax/gambia";
import { dalasi, moneyShort, pct } from "@/lib/format";
import { GM_SALARIES, inList, neighbours } from "@/lib/salaries";
import { sources } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return GM_SALARIES.map((a) => ({ amount: String(a) }));
}

const short = (n: number) => moneyShort("gm", n);

export async function generateMetadata({ params }: { params: Promise<{ amount: string }> }): Promise<Metadata> {
  const gross = inList(GM_SALARIES, (await params).amount);
  if (!gross) return {};
  const r = gambiaSimple(gross);
  const title = `${short(gross)} Salary After Tax in The Gambia (2026) — ${dalasi(r.netMonthly)} Take-Home`;
  const description = `On ${short(gross)} a month you pay ${dalasi(r.payeMonthly)} PAYE and take home ${dalasi(r.netMonthly)}, using the GRA's employment income tax bands. Full breakdown.`;
  const url = `/gambia/salary/${gross}`;
  return { title: { absolute: title }, description, alternates: { canonical: url }, openGraph: { title, description, url } };
}

export default async function Page({ params }: { params: Promise<{ amount: string }> }) {
  const gross = inList(GM_SALARIES, (await params).amount);
  if (!gross) notFound();
  const r = gambiaSimple(gross);
  const { prev, next } = neighbours(GM_SALARIES, gross);

  const figures = [
    { label: "Take-home a month", value: dalasi(r.netMonthly), strong: true },
    { label: "PAYE a month", value: dalasi(r.payeMonthly) },
    { label: "PAYE a year", value: dalasi(r.bands.tax) },
    { label: "Effective tax rate", value: pct(r.effectiveRate) },
  ];

  return (
    <div className="wrap">
      <PageHead
        crumbs={[
          { href: "/gambia", label: "The Gambia" },
          { href: "/gambia/salary", label: "Salary after tax" },
          { href: `/gambia/salary/${gross}`, label: short(gross) },
        ]}
        kicker={
          <>
            <Flag code="gm" className="mr-2" /> Salary after tax
          </>
        }
        title={`${short(gross)} a month after tax in The Gambia`}
        lead={
          <>
            On {short(gross)} a month ({dalasi(gross * 12)} a year) you pay {dalasi(r.payeMonthly)} PAYE and take home{" "}
            <strong className="text-ink">{dalasi(r.netMonthly)}</strong>, before any pension deduction.
          </>
        }
      />

      <dl className="mt-8 grid grid-cols-1 border-l border-t border-rule sm:grid-cols-2 lg:grid-cols-4">
        {figures.map((f) => (
          <div key={f.label} className={`flex items-baseline justify-between gap-4 border-b border-r border-rule px-4 py-3 sm:block sm:p-5 ${f.strong ? "bg-surface" : ""}`}>
            <dt className="kicker">{f.label}</dt>
            <dd className={`figure text-right sm:mt-3 sm:text-left ${f.strong ? "text-3xl sm:text-5xl" : "text-2xl sm:text-3xl"}`}>{f.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-2">
        <section aria-labelledby="breakdown">
          <SectionTitle kicker="Breakdown" id="breakdown">
            Where your {short(gross)} goes
          </SectionTitle>
          <LedgerTable
            cols={["Monthly", "Yearly"]}
            rows={[
              { label: "Gross salary", values: [dalasi(gross), dalasi(gross * 12)] },
              { label: "PAYE income tax", values: [dalasi(r.payeMonthly), dalasi(r.bands.tax)], out: true },
              { label: "Take-home pay", values: [dalasi(r.netMonthly), dalasi(r.netMonthly * 12)], total: true },
            ]}
          />
          <p className="mt-3 text-xs text-ink-3">
            No deductions are allowed before PAYE. Any pension or social security contribution comes out of the take-home figure.
          </p>
        </section>
        <section aria-labelledby="bands">
          <SectionTitle kicker="Tax bands" id="bands">
            How the PAYE is worked out
          </SectionTitle>
          <BandTable rows={r.bands.rows} country="gm" caption={`Yearly bands applied to ${dalasi(gross * 12)}`} />
          <p className="mt-3 text-sm text-ink-2">Yearly figures, divided by 12 for the monthly PAYE. Top band {pct(r.bands.marginalRate)}.</p>
        </section>
      </div>

      <section className="mt-14" aria-labelledby="calc">
        <SectionTitle kicker="Your situation" id="calc">
          Add your pension deduction
        </SectionTitle>
        <GambiaCalculator initialGross={gross} linkable={false} />
      </section>

      <nav aria-label="Other salaries" className="mt-14 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-6">
        {prev ? (
          <Link className="btn" href={`/gambia/salary/${prev}`}>
            ← {short(prev)}
          </Link>
        ) : (
          <span />
        )}
        <Link className="link text-sm font-semibold" href="/gambia/salary">
          All Gambian salaries
        </Link>
        {next ? (
          <Link className="btn" href={`/gambia/salary/${next}`}>
            {short(next)} →
          </Link>
        ) : (
          <span />
        )}
      </nav>

      <Sources items={[sources.gmGraBrochure, sources.gmGraFaq, sources.gmBudget2025]} />
    </div>
  );
}
