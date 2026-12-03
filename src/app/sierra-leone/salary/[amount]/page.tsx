import Link from "next/link";
import Flag from "@/components/Flag";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import SierraLeoneCalculator from "@/components/SierraLeoneCalculator";
import { BandTable, PageHead, SectionTitle, Sources } from "@/components/ui";
import { LedgerTable } from "@/components/ledger";
import { sierraLeonePaye, sierraLeoneSimple } from "@/lib/tax/sierraLeone";
import { leone, moneyShort, pct } from "@/lib/format";
import { SL_SALARIES, inList, neighbours } from "@/lib/salaries";
import { sources } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return SL_SALARIES.map((a) => ({ amount: String(a) }));
}

const short = (n: number) => moneyShort("sl", n);

export async function generateMetadata({ params }: { params: Promise<{ amount: string }> }): Promise<Metadata> {
  const gross = inList(SL_SALARIES, (await params).amount);
  if (!gross) return {};
  const r = sierraLeoneSimple(gross);
  const title = `${short(gross)} Salary After Tax in Sierra Leone (2026) — ${leone(r.netMonthly)} Take-Home`;
  const description = `On a basic salary of ${short(gross)} a month you take home ${leone(r.netMonthly)} after 5% NASSIT and ${leone(r.payeMonthly)} PAYE. Full breakdown and tax bands.`;
  const url = `/sierra-leone/salary/${gross}`;
  return { title: { absolute: title }, description, alternates: { canonical: url }, openGraph: { title, description, url } };
}

const ALLOWANCE_SPLITS = [0, 0.2, 0.4];

export default async function Page({ params }: { params: Promise<{ amount: string }> }) {
  const gross = inList(SL_SALARIES, (await params).amount);
  if (!gross) notFound();
  const r = sierraLeoneSimple(gross);
  const { prev, next } = neighbours(SL_SALARIES, gross);
  const splits = ALLOWANCE_SPLITS.map((share) => ({
    share,
    r: sierraLeonePaye({ basicMonthly: gross * (1 - share), allowancesMonthly: gross * share, nassit: true }),
  }));

  const figures = [
    { label: "Take-home a month", value: leone(r.netMonthly), strong: true },
    { label: "PAYE a month", value: leone(r.payeMonthly) },
    { label: "NASSIT (5%) a month", value: leone(r.nassitEmployee) },
    { label: "Effective tax rate", value: pct(r.effectiveRate) },
  ];

  return (
    <div className="wrap">
      <PageHead
        crumbs={[
          { href: "/sierra-leone", label: "Sierra Leone" },
          { href: "/sierra-leone/salary", label: "Salary after tax" },
          { href: `/sierra-leone/salary/${gross}`, label: short(gross) },
        ]}
        kicker={
          <>
            <Flag code="sl" className="mr-2" /> Salary after tax
          </>
        }
        title={`${short(gross)} a month after tax in Sierra Leone`}
        lead={
          <>
            On a basic salary of {short(gross)} a month you take home <strong className="text-ink">{leone(r.netMonthly)}</strong>{" "}
            after 5% NASSIT and PAYE.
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
              { label: "Basic salary", values: [leone(gross), leone(gross * 12)] },
              { label: "NASSIT (5%)", values: [leone(r.nassitEmployee), leone(r.nassitEmployee * 12)], out: true },
              { label: "PAYE income tax", sub: `On chargeable income of ${leone(r.chargeableMonthly)} a month`, values: [leone(r.payeMonthly), leone(r.payeMonthly * 12)], out: true },
              { label: "Take-home pay", values: [leone(r.netMonthly), leone(r.netMonthly * 12)], total: true },
            ]}
          />
          <p className="mt-3 text-xs text-ink-3">
            Assumes the whole amount is basic salary. Your employer also pays {leone(r.nassitEmployer)} a month (10%) to NASSIT.
          </p>
        </section>
        <section aria-labelledby="bands">
          <SectionTitle kicker="Tax bands" id="bands">
            How the {leone(r.payeMonthly)} PAYE is worked out
          </SectionTitle>
          <BandTable rows={r.bands.rows} country="sl" caption={`Monthly bands applied to ${leone(r.chargeableMonthly)}`} />
          <p className="mt-3 text-sm text-ink-2">Monthly figures. Your top band is {pct(r.bands.marginalRate)}.</p>
        </section>
      </div>

      <section className="mt-12" aria-labelledby="split">
        <SectionTitle kicker="Basic vs allowances" id="split">
          If part of it is allowances
        </SectionTitle>
        <LedgerTable
          cols={["NASSIT", "PAYE", "Take-home"]}
          rows={splits.map((s) => ({
            label: s.share === 0 ? "All basic salary" : `${pct(1 - s.share, 0)} basic, ${pct(s.share, 0)} allowances`,
            values: [leone(s.r.nassitEmployee), leone(s.r.payeMonthly), leone(s.r.netMonthly)],
          }))}
        />
        <p className="mt-3 text-xs text-ink-3">
          The first NLe 600 a month of allowances is tax-free, and NASSIT is charged on basic salary only.
        </p>
      </section>

      <section className="mt-14" aria-labelledby="calc">
        <SectionTitle kicker="Your situation" id="calc">
          Enter your own basic, allowances and other pay
        </SectionTitle>
        <SierraLeoneCalculator initialBasic={gross} linkable={false} />
      </section>

      <nav aria-label="Other salaries" className="mt-14 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-6">
        {prev ? (
          <Link className="btn" href={`/sierra-leone/salary/${prev}`}>
            ← {short(prev)} a month
          </Link>
        ) : (
          <span />
        )}
        <Link className="link text-sm font-semibold" href="/sierra-leone/salary">
          All Sierra Leone salaries
        </Link>
        {next ? (
          <Link className="btn" href={`/sierra-leone/salary/${next}`}>
            {short(next)} a month →
          </Link>
        ) : (
          <span />
        )}
      </nav>

      <Sources items={[sources.slNraGuide, sources.slFinanceAct2025]} />
    </div>
  );
}
