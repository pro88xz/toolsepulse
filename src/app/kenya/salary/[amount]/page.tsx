import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Flag from "@/components/Flag";
import KenyaCalculator from "@/components/KenyaCalculator";
import { BandTable, PageHead, SectionTitle, Sources } from "@/components/ui";
import { LedgerTable } from "@/components/ledger";
import { kenyaSimple } from "@/lib/tax/kenya";
import { kes, moneyShort, pct } from "@/lib/format";
import { KE_SALARIES, inList, neighbours } from "@/lib/salaries";
import { sources } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return KE_SALARIES.map((a) => ({ amount: String(a) }));
}

const short = (n: number) => moneyShort("ke", n);

export async function generateMetadata({ params }: { params: Promise<{ amount: string }> }): Promise<Metadata> {
  const gross = inList(KE_SALARIES, (await params).amount);
  if (!gross) return {};
  const r = kenyaSimple(gross);
  const title = `${short(gross)} Salary After Tax in Kenya (2026) — ${kes(r.netMonthly)} Take-Home`;
  const description = `On ${short(gross)} a month you take home ${kes(r.netMonthly)} after NSSF ${kes(r.nssf)}, SHIF ${kes(r.shif)}, housing levy ${kes(r.housingLevy)} and PAYE ${kes(r.payeMonthly)}. Full payslip breakdown.`;
  const url = `/kenya/salary/${gross}`;
  return { title: { absolute: title }, description, alternates: { canonical: url }, openGraph: { title, description, url } };
}

export default async function Page({ params }: { params: Promise<{ amount: string }> }) {
  const gross = inList(KE_SALARIES, (await params).amount);
  if (!gross) notFound();
  const r = kenyaSimple(gross);
  const { prev, next } = neighbours(KE_SALARIES, gross);

  const figures = [
    { label: "Take-home a month", value: kes(r.netMonthly), strong: true },
    { label: "PAYE a month", value: kes(r.payeMonthly) },
    { label: "NSSF + SHIF + levy", value: kes(r.nssf + r.shif + r.housingLevy) },
    { label: "PAYE rate on gross", value: pct(r.effectiveRate) },
  ];

  return (
    <div className="wrap">
      <PageHead
        crumbs={[
          { href: "/kenya", label: "Kenya" },
          { href: "/kenya/salary", label: "Salary after tax" },
          { href: `/kenya/salary/${gross}`, label: short(gross) },
        ]}
        kicker={
          <>
            <Flag code="ke" className="mr-2" /> Salary after tax · 2026
          </>
        }
        title={`${short(gross)} a month after tax in Kenya`}
        lead={
          <>
            On a gross salary of {short(gross)} a month you take home <strong className="text-ink">{kes(r.netMonthly)}</strong>{" "}
            after NSSF, SHIF, the housing levy and PAYE.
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
          <SectionTitle kicker="Payslip" id="breakdown">
            Where your {short(gross)} goes
          </SectionTitle>
          <LedgerTable
            cols={["Monthly", "Yearly"]}
            rows={[
              { label: "Gross salary", values: [kes(gross), kes(gross * 12)] },
              { label: "NSSF (Tier I + II)", values: [kes(r.nssf), kes(r.nssf * 12)], out: true },
              { label: "SHIF (2.75%)", values: [kes(r.shif), kes(r.shif * 12)], out: true },
              { label: "Housing levy (1.5%)", values: [kes(r.housingLevy), kes(r.housingLevy * 12)], out: true },
              { label: "PAYE", sub: `After KES 2,400 personal relief, on taxable pay of ${kes(r.taxableMonthly)}`, values: [kes(r.payeMonthly), kes(r.payeMonthly * 12)], out: true },
              { label: "Take-home pay", values: [kes(r.netMonthly), kes(r.netMonthly * 12)], total: true },
            ]}
          />
        </section>
        <section aria-labelledby="bands">
          <SectionTitle kicker="Tax bands" id="bands">
            How the PAYE is worked out
          </SectionTitle>
          <BandTable rows={r.bands.rows} country="ke" caption={`Monthly bands applied to ${kes(r.taxableMonthly)}`} />
          <p className="mt-3 text-sm text-ink-2">
            Tax before relief {kes(r.taxBeforeRelief)}, less personal relief {kes(r.relief)} = {kes(r.payeMonthly)}. Top band{" "}
            {pct(r.bands.marginalRate)}.
          </p>
        </section>
      </div>

      <section className="mt-12 max-w-2xl" aria-labelledby="employer">
        <SectionTitle kicker="For employers" id="employer">
          What this salary costs the employer
        </SectionTitle>
        <LedgerTable
          cols={["Monthly"]}
          rows={[
            { label: "Gross salary", values: [kes(gross)] },
            { label: "Employer NSSF (matches employee)", values: [kes(r.employerNssf)] },
            { label: "Employer housing levy (1.5%)", values: [kes(r.employerHousingLevy)] },
            { label: "Total cost", values: [kes(gross + r.employerNssf + r.employerHousingLevy)], total: true },
          ]}
        />
      </section>

      <section className="mt-14" aria-labelledby="calc">
        <SectionTitle kicker="Your situation" id="calc">
          Enter your own salary
        </SectionTitle>
        <KenyaCalculator initialGross={gross} linkable={false} />
      </section>

      <nav aria-label="Other salaries" className="mt-14 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-6">
        {prev ? (
          <Link className="btn" href={`/kenya/salary/${prev}`}>
            ← {short(prev)}
          </Link>
        ) : (
          <span />
        )}
        <Link className="link text-sm font-semibold" href="/kenya/salary">
          All Kenyan salaries
        </Link>
        {next ? (
          <Link className="btn" href={`/kenya/salary/${next}`}>
            {short(next)} →
          </Link>
        ) : (
          <span />
        )}
      </nav>

      <Sources items={[sources.kePwcRates, sources.kePwcOther, sources.kePwcDeductions, sources.keKraPaye]} />
    </div>
  );
}
