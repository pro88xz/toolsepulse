import Link from "next/link";
import Flag from "@/components/Flag";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import GhanaCalculator from "@/components/GhanaCalculator";
import { BandTable, PageHead, SectionTitle, Sources } from "@/components/ui";
import { ghanaPaye, ghanaSimple } from "@/lib/tax/ghana";
import { cedi, pct } from "@/lib/format";
import { GH_SALARIES, neighbours } from "@/lib/salaries";
import { sources } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return GH_SALARIES.map((a) => ({ amount: String(a) }));
}

function parse(amount: string) {
  const n = Number(amount);
  return (GH_SALARIES as readonly number[]).includes(n) ? n : undefined;
}

const short = (n: number) => `GH₵${n.toLocaleString("en")}`;

export async function generateMetadata({ params }: { params: Promise<{ amount: string }> }): Promise<Metadata> {
  const gross = parse((await params).amount);
  if (!gross) return {};
  const { now } = ghanaSimple(gross);
  const title = `${short(gross)} Salary After Tax in Ghana (2026) — ${cedi(now.netMonthly)} Take-Home`;
  const description = `On ${short(gross)} a month you take home ${cedi(now.netMonthly)} after 5.5% SSNIT and ${cedi(now.payeMonthly)} PAYE at the rates in force from 1 September 2026. Full breakdown and comparison.`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/ghana/salary/${gross}` },
    openGraph: { title, description, url: `/ghana/salary/${gross}` },
  };
}

const SPLITS = [1, 0.8, 0.6];

export default async function Page({ params }: { params: Promise<{ amount: string }> }) {
  const gross = parse((await params).amount);
  if (!gross) notFound();

  const { now, before } = ghanaSimple(gross);
  const diff = before.payeMonthly - now.payeMonthly;
  const { prev, next } = neighbours(GH_SALARIES, gross);

  const splits = SPLITS.map((share) => {
    const r = ghanaPaye({ basicMonthly: gross * share, allowancesMonthly: gross * (1 - share), ssnit: true, schedule: "sep-2026" });
    return { share, ssnit: r.ssnitEmployee, paye: r.payeMonthly, net: r.netMonthly };
  });

  const figures = [
    { label: "Take-home a month", value: cedi(now.netMonthly), strong: true },
    { label: "PAYE a month", value: cedi(now.payeMonthly) },
    { label: "SSNIT (5.5%) a month", value: cedi(now.ssnitEmployee) },
    { label: "Effective tax rate", value: pct(now.effectiveRate) },
  ];

  return (
    <div className="wrap">
      <PageHead
        crumbs={[
          { href: "/ghana", label: "Ghana" },
          { href: "/ghana/salary", label: "Salary after tax" },
          { href: `/ghana/salary/${gross}`, label: short(gross) },
        ]}
        kicker={
          <>
            <Flag code="gh" className="mr-2" /> Salary after tax · rates from 1 Sept 2026
          </>
        }
        title={`${short(gross)} a month after tax in Ghana`}
        lead={
          <>
            On a salary of {short(gross)} a month you take home <strong className="text-ink">{cedi(now.netMonthly)}</strong>{" "}
            after your 5.5% SSNIT contribution and PAYE at the rates in force from 1 September 2026.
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
          <div className="scroll-x">
          <table className="ledger text-[0.92rem] sm:text-base">
            <thead>
              <tr>
                <th scope="col"><span className="sr-only">Item</span></th>
                <th scope="col" className="amt kicker">
                  Monthly
                </th>
                <th scope="col" className="amt kicker">
                  Yearly
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Basic salary</th>
                <td className="amt">{cedi(gross)}</td>
                <td className="amt">{cedi(gross * 12)}</td>
              </tr>
              <tr>
                <th scope="row">SSNIT (5.5%)</th>
                <td className="amt out">−{cedi(now.ssnitEmployee)}</td>
                <td className="amt out">−{cedi(now.ssnitEmployee * 12)}</td>
              </tr>
              <tr>
                <th scope="row">
                  PAYE income tax
                  <span className="sub">On chargeable income of {cedi(now.chargeableMonthly)} a month</span>
                </th>
                <td className="amt out">−{cedi(now.payeMonthly)}</td>
                <td className="amt out">−{cedi(now.payeMonthly * 12)}</td>
              </tr>
              <tr className="total">
                <th scope="row">Take-home pay</th>
                <td className="amt">{cedi(now.netMonthly)}</td>
                <td className="amt">{cedi(now.netMonthly * 12)}</td>
              </tr>
            </tbody>
          </table>
          </div>
          <p className="mt-3 text-xs text-ink-3">
            Assumes the whole amount is basic salary. Your employer also pays {cedi(now.ssnitEmployer)} a month (13%) into SSNIT,
            which is not taken from your pay.
          </p>
        </section>

        <section aria-labelledby="bands">
          <SectionTitle kicker="Tax bands" id="bands">
            How the {cedi(now.payeMonthly)} PAYE is worked out
          </SectionTitle>
          <BandTable rows={now.bands.rows} country="gh" caption={`Monthly bands applied to ${cedi(now.chargeableMonthly)}`} />
          <p className="mt-3 text-sm text-ink-2">
            Monthly figures. Your top band is {pct(now.bands.marginalRate)}.
          </p>
        </section>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-2">
        <section aria-labelledby="compare">
          <SectionTitle kicker="September vs January rates" id="compare">
            {Math.abs(diff) < 0.005
              ? "No change from the January–August rates"
              : `${cedi(Math.abs(diff))} ${diff > 0 ? "less" : "more"} tax a month since September`}
          </SectionTitle>
          <div className="scroll-x">
          <table className="ledger text-[0.92rem] sm:text-base">
            <thead>
              <tr>
                <th scope="col"><span className="sr-only">Item</span></th>
                <th scope="col" className="amt kicker">
                  Jan–Aug 2026
                </th>
                <th scope="col" className="amt kicker">
                  From Sept 2026
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Tax-free band</th>
                <td className="amt">GH₵490.00</td>
                <td className="amt">GH₵588.00</td>
              </tr>
              <tr>
                <th scope="row">PAYE a month</th>
                <td className="amt">{cedi(before.payeMonthly)}</td>
                <td className="amt">{cedi(now.payeMonthly)}</td>
              </tr>
              <tr className="total">
                <th scope="row">Take-home a month</th>
                <td className="amt">{cedi(before.netMonthly)}</td>
                <td className="amt">{cedi(now.netMonthly)}</td>
              </tr>
            </tbody>
          </table>
          </div>
        </section>

        <section aria-labelledby="split">
          <SectionTitle kicker="Basic vs allowances" id="split">
            If part of it is allowances
          </SectionTitle>
          <div className="scroll-x">
          <table className="ledger text-[0.92rem] sm:text-base">
            <thead>
              <tr>
                <th scope="col" className="kicker">
                  Basic share
                </th>
                <th scope="col" className="amt kicker">
                  SSNIT
                </th>
                <th scope="col" className="amt kicker">
                  PAYE
                </th>
                <th scope="col" className="amt kicker">
                  Take-home
                </th>
              </tr>
            </thead>
            <tbody>
              {splits.map((s) => (
                <tr key={s.share}>
                  <td>{pct(s.share, 0)} basic</td>
                  <td className="amt">{cedi(s.ssnit)}</td>
                  <td className="amt">{cedi(s.paye)}</td>
                  <td className="amt font-semibold">{cedi(s.net)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
          <p className="mt-3 text-xs text-ink-3">
            SSNIT is charged on basic salary only. A smaller basic means less SSNIT, a little more PAYE, and a smaller pension
            later.
          </p>
        </section>
      </div>

      <section className="mt-14" aria-labelledby="calc">
        <SectionTitle kicker="Your situation" id="calc">
          Enter your own basic and allowances
        </SectionTitle>
        <GhanaCalculator initialBasic={gross} linkable={false} />
      </section>

      <nav aria-label="Other salaries" className="mt-14 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-6">
        {prev ? (
          <Link className="btn" href={`/ghana/salary/${prev}`}>
            ← {short(prev)} a month
          </Link>
        ) : (
          <span />
        )}
        <Link className="link text-sm font-semibold" href="/ghana/salary">
          All Ghanaian salaries
        </Link>
        {next ? (
          <Link className="btn" href={`/ghana/salary/${next}`}>
            {short(next)} a month →
          </Link>
        ) : (
          <span />
        )}
      </nav>

      <Sources items={[sources.ghMercans, sources.ghAkatua, sources.ghGra]} />
    </div>
  );
}
