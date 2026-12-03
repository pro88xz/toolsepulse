import Link from "next/link";
import Flag, { type FlagCode } from "@/components/Flag";
import type { Metadata } from "next";
import { nigeriaSimple } from "@/lib/tax/nigeria";
import { ghanaSimple } from "@/lib/tax/ghana";
import { sierraLeoneSimple } from "@/lib/tax/sierraLeone";
import { liberiaIncomeTax } from "@/lib/tax/liberia";
import { kenyaSimple } from "@/lib/tax/kenya";
import { gambiaSimple } from "@/lib/tax/gambia";
import { cedi, dalasi, kes, leone, naira, pct, usd } from "@/lib/format";
import { site } from "@/lib/site";
import { SectionTitle } from "@/components/ui";
import QuickCalc from "@/components/QuickCalc";
import { GH_SALARIES, GM_SALARIES, KE_SALARIES, NG_ANNUAL_SALARIES, NG_SALARIES, SL_SALARIES } from "@/lib/salaries";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const NG_FEATURED = [100_000, 200_000, 300_000, 500_000, 1_000_000];
const GH_FEATURED = [2_000, 3_000, 5_000, 10_000, 20_000];
const SL_FEATURED = [1_000, 2_000, 3_000, 5_000, 10_000];
const LR_FEATURED = [300, 500, 1_000, 2_000, 5_000];
const KE_FEATURED = [30_000, 50_000, 100_000, 200_000, 500_000];
const GM_FEATURED = [5_000, 10_000, 15_000, 25_000, 50_000];
/** Illustration only; the Liberia calculator asks for the user's own rate. */
const LR_EXAMPLE_RATE = 190;

const POPULAR = [
  { code: "NG", href: "/nigeria/freelancer-tax-calculator", label: "Freelancer tax calculator", note: "Self-employed or paid in dollars? Tax on your profit." },
  { code: "NG", href: "/nigeria/net-to-gross-calculator", label: "Net to gross", note: "The gross salary to ask for in a job offer." },
  { code: "NG", href: "/nigeria/payslip-generator", label: "Payslip generator", note: "PAYE, pension and NHF worked out. Print or PDF." },
  { code: "NG", href: "/nigeria/salary/per-annum", label: "Per annum after tax", note: "₦1m to ₦100m a year, per month and per year." },
  { code: "GH", href: "/ghana/bonus-overtime-tax-calculator", label: "Bonus & overtime tax", note: "The 5% bonus rate and junior staff overtime." },
  { code: "GH", href: "/ghana/ssnit-calculator", label: "SSNIT calculator", note: "Tier 1, NHIS and Tier 2, and the tax it saves." },
  { code: "GH", href: "/ghana/payslip-generator", label: "Ghana payslip generator", note: "SSNIT and PAYE worked out. Print or PDF." },
  { code: "KE", href: "/kenya/paye-calculator", label: "Kenya net salary calculator", note: "PAYE, NSSF, SHIF and housing levy in one place." },
];

const changes = [
  {
    figure: "₦800,000",
    title: "Tax-free income in Nigeria",
    body: "The first ₦800,000 of yearly taxable income is taxed at 0% from 1 January 2026. The old consolidated relief allowance is gone.",
    href: "/nigeria/guides/tax-act-2025-what-changed",
  },
  {
    figure: "₦500,000",
    title: "New rent relief cap",
    body: "Tenants in Nigeria can deduct 20% of the rent they pay, up to ₦500,000 a year, if they declare it with proof.",
    href: "/nigeria/guides/tax-act-2025-what-changed",
  },
  {
    figure: "GH₵588",
    title: "Tax-free pay in Ghana",
    body: "From 1 September 2026 the first GH₵588 of monthly chargeable income is tax-free, up from GH₵490. The middle bands are narrower.",
    href: "/ghana/guides/paye-changes-september-2026",
  },
  {
    figure: "20%",
    title: "Ghana’s new VAT rate",
    body: "VAT, NHIL and GETFund now sit on the same base for a flat 20%, down from 21.9%. The 1% COVID-19 levy is gone.",
    href: "/ghana/guides/vat-changes-2026",
  },
];

const PROMISES = ["Every tax band shown", "Old and new rules side by side", "Sources on every page", "Runs in your browser — nothing stored"];

/** Calculators and generators (not tables or guides), counted from the country hubs. */
const TOOL_COUNT = [
  "nigeria/paye-calculator", "nigeria/freelancer-tax-calculator", "nigeria/net-to-gross-calculator", "nigeria/payslip-generator", "nigeria/pension-calculator", "nigeria/vat-calculator",
  "ghana/paye-calculator", "ghana/net-to-gross-calculator", "ghana/bonus-overtime-tax-calculator", "ghana/ssnit-calculator", "ghana/payslip-generator", "ghana/vat-calculator",
  "sierra-leone/paye-calculator", "sierra-leone/net-to-gross-calculator",
  "liberia/income-tax-calculator",
  "kenya/paye-calculator", "kenya/net-to-gross-calculator",
  "gambia/paye-calculator",
].length;

const SALARY_PAGES = NG_SALARIES.length + NG_ANNUAL_SALARIES.length + GH_SALARIES.length + SL_SALARIES.length + KE_SALARIES.length + GM_SALARIES.length;

const STATS = [
  { value: "6", label: "Countries covered" },
  { value: String(TOOL_COUNT), label: "Calculators & tools" },
  { value: String(SALARY_PAGES), label: "Ready salary answers" },
  { value: new Date(site.rulesCheckedISO).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" }), label: "Rules last checked" },
];

const TIMELINE = [
  { when: "2026-01-01", label: "1 Jan 2026", code: "NG", text: "Nigeria Tax Act 2025 in force: first ₦800,000 tax-free, new rent relief.", href: "/nigeria/guides/tax-act-2025-what-changed" },
  { when: "2026-01-01", label: "1 Jan 2026", code: "GH", text: "Ghana VAT becomes a flat 20%; the 1% COVID-19 levy ends.", href: "/ghana/guides/vat-changes-2026" },
  { when: "2026-02-01", label: "1 Feb 2026", code: "KE", text: "Kenya NSSF upper limit rises to KES 108,000: up to KES 6,480 a month each from employee and employer.", href: "/kenya/guides/payslip-deductions-explained" },
  { when: "2026-09-01", label: "1 Sep 2026", code: "GH", text: "New PAYE bands (Act 1178): tax-free pay rises to GH₵588 a month.", href: "/ghana/guides/paye-changes-september-2026" },
  { when: "2026-11-12", label: "12 Nov 2026", code: "GH", text: "Ghana’s 2027 budget: no new taxes, PAYE bands unchanged." },
  { when: "2027-01-31", label: "31 Jan 2027", code: "NG", text: "Employers file the 2026 annual return of staff pay and PAYE.", href: "/nigeria/guides/file-2026-tax-return" },
  { when: "2027-03-31", label: "31 Mar 2027", code: "NG", text: "Individuals and the self-employed file their 2026 tax return.", href: "/nigeria/guides/freelancer-remote-worker-tax" },
];

/** Build date: pages are rebuilt on every deploy. */
const TODAY = new Date().toISOString().slice(0, 10);
const NEXT = TIMELINE.findIndex((t) => t.when >= TODAY);

export default function Home() {
  return (
    <>
      <section className="border-b border-ink">
        <div className="wrap grid grid-cols-1 gap-x-14 gap-y-8 pb-14 pt-10 sm:pt-14 lg:grid-cols-[1.08fr_1fr]">
          <div className="lg:col-start-1 lg:row-start-1 lg:self-end">
            <p className="kicker">
              <span className="sm:hidden">6 countries · Updated for 2026</span>
              <span className="hidden sm:inline">Nigeria · Ghana · Kenya · Sierra Leone · Liberia · The Gambia</span>
            </p>
            <h1 className="display mt-4 text-[2.5rem] sm:text-6xl lg:text-[4.1rem]">
              What you really take home under the 2026 tax rules.
            </h1>
          </div>
          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
            <QuickCalc />
          </div>
          <div className="lg:col-start-1 lg:row-start-2 lg:self-start">
            <p className="max-w-xl text-lg text-ink-2">
              Type a salary and get the answer in a second. Then see every band, deduction and source behind it — salary, PAYE,
              VAT and payslip tools built on each country’s current tax law.
            </p>
            <ul className="mt-8 grid max-w-lg grid-cols-1 gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
              {PROMISES.map((t) => (
                <li key={t} className="flex items-start gap-2">
                  <svg aria-hidden="true" viewBox="0 0 16 16" className="mt-0.5 h-4 w-4 flex-none text-accent">
                    <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" />
                  </svg>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="proof" aria-label="ToolsePulse in numbers">
        <div className="wrap grid grid-cols-2 gap-x-6 gap-y-8 py-9 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label}>
              <p className="figure text-4xl sm:text-5xl">{s.value}</p>
              <p className="kicker mt-2">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap py-14" aria-labelledby="desks">
        <h2 id="desks" className="sr-only">
          Calculators by country
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <CountryDesk
            code="NG"
            name="Nigeria"
            law="Nigeria Tax Act 2025 · in force 1 January 2026"
            base="/nigeria"
            tools={[
              { href: "/nigeria/paye-calculator", label: "PAYE & salary calculator", note: "Pension, NHF, rent relief, old vs new" },
              { href: "/nigeria/salary", label: "Salary after tax table", note: "₦70,000 to ₦10m a month" },
              { href: "/nigeria/vat-calculator", label: "VAT calculator", note: "Add or remove 7.5%" },
            ]}
            rows={NG_FEATURED.map((g) => {
              const { now } = nigeriaSimple(g);
              return { gross: naira(g), net: naira(now.netAnnual / 12), rate: pct(now.effectiveRate), href: `/nigeria/salary/${g}` };
            })}
            footnote="Monthly, with 8% pension and no other reliefs."
          />
          <CountryDesk
            code="GH"
            name="Ghana"
            law="Income Tax (Amendment) Act 2026 · from 1 September 2026"
            base="/ghana"
            tools={[
              { href: "/ghana/paye-calculator", label: "PAYE & SSNIT calculator", note: "Basic, allowances, Sept vs Jan rates" },
              { href: "/ghana/salary", label: "Salary after tax table", note: "GH₵800 to GH₵100,000 a month" },
              { href: "/ghana/vat-calculator", label: "VAT calculator", note: "VAT, NHIL and GETFund at 20%" },
            ]}
            rows={GH_FEATURED.map((g) => {
              const { now } = ghanaSimple(g);
              return { gross: `GH₵${g.toLocaleString("en")}`, net: cedi(now.netMonthly), rate: pct(now.effectiveRate), href: `/ghana/salary/${g}` };
            })}
            footnote="Monthly, all basic salary, with 5.5% SSNIT."
          />
          <CountryDesk
            code="SL"
            name="Sierra Leone"
            law="Income Tax Act 2000 · NRA bands in new leones"
            base="/sierra-leone"
            tools={[
              { href: "/sierra-leone/paye-calculator", label: "PAYE & NASSIT calculator", note: "Basic, allowances, bonus" },
              { href: "/sierra-leone/salary", label: "Salary after tax table", note: "NLe 800 to NLe 50,000 a month" },
              { href: "/sierra-leone/net-to-gross-calculator", label: "Net to gross", note: "Gross needed for a take-home" },
            ]}
            rows={SL_FEATURED.map((g) => {
              const r = sierraLeoneSimple(g);
              return { gross: `NLe ${g.toLocaleString("en")}`, net: leone(r.netMonthly), rate: pct(r.effectiveRate), href: `/sierra-leone/salary/${g}` };
            })}
            footnote="Monthly, all basic salary, with 5% NASSIT."
          />
          <CountryDesk
            code="LR"
            name="Liberia"
            law="Revenue Code of Liberia · resident bands"
            base="/liberia"
            tools={[
              { href: "/liberia/income-tax-calculator", label: "Income tax calculator", note: "Salary in USD or LRD" },
              { href: "/liberia", label: "Tax bands", note: "0%, 5%, 15%, 25%" },
            ]}
            rows={LR_FEATURED.map((g) => {
              const r = liberiaIncomeTax({ grossMonthly: g, currency: "USD", lrdPerUsd: LR_EXAMPLE_RATE, nasscorpRate: 0.04 });
              return { gross: `US$${g.toLocaleString("en")}`, net: usd(r.netMonthly), rate: pct(r.effectiveRate), href: `/liberia/income-tax-calculator?gross=${g}&fx=${LR_EXAMPLE_RATE}` };
            })}
            footnote={`Monthly, in US dollars at an example rate of L$${LR_EXAMPLE_RATE} per US$1, with 4% NASSCORP.`}
          />
          <CountryDesk
            code="KE"
            name="Kenya"
            law="KRA bands · NSSF limits from 1 Feb 2026"
            base="/kenya"
            tools={[
              { href: "/kenya/paye-calculator", label: "PAYE & net salary", note: "NSSF, SHIF, housing levy" },
              { href: "/kenya/salary", label: "Salary after tax table", note: "KES 15,000 to KES 1m a month" },
              { href: "/kenya/net-to-gross-calculator", label: "Net to gross", note: "Gross needed for a take-home" },
            ]}
            rows={KE_FEATURED.map((g) => {
              const r = kenyaSimple(g);
              return { gross: `KES ${g.toLocaleString("en")}`, net: kes(r.netMonthly), rate: pct(r.effectiveRate), href: `/kenya/salary/${g}` };
            })}
            footnote="Monthly, after NSSF, SHIF, housing levy and personal relief."
          />
          <CountryDesk
            code="GM"
            name="The Gambia"
            law="GRA employment income tax bands"
            base="/gambia"
            tools={[
              { href: "/gambia/paye-calculator", label: "PAYE calculator", note: "Every band, in dalasi" },
              { href: "/gambia/salary", label: "Salary after tax table", note: "D3,000 to D100,000 a month" },
              { href: "/gambia/guides/paye-explained", label: "PAYE explained", note: "Bands, exemptions, GRA example" },
            ]}
            rows={GM_FEATURED.map((g) => {
              const r = gambiaSimple(g);
              return { gross: `D${g.toLocaleString("en")}`, net: dalasi(r.netMonthly), rate: pct(r.effectiveRate), href: `/gambia/salary/${g}` };
            })}
            footnote="Monthly, before any pension deduction."
          />
        </div>
      </section>

      <section className="wrap pb-14" aria-labelledby="popular">
        <SectionTitle kicker="Most useful" id="popular">
          Tools people use every payday
        </SectionTitle>
        <ul className="grid grid-cols-1 gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
          {POPULAR.map((t) => (
            <li key={t.href} className="bg-surface">
              <Link href={t.href} className="group block h-full p-5 no-underline">
                <Flag code={t.code.toLowerCase() as FlagCode} />
                <span className="mt-3 block font-semibold group-hover:text-accent group-hover:underline">{t.label}</span>
                <span className="mt-1 block text-sm text-ink-2">{t.note}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-rule bg-surface">
        <div className="wrap py-14">
          <SectionTitle kicker="2026 at a glance">Four changes that move your pay</SectionTitle>
          <ol className="grid grid-cols-1 gap-px overflow-hidden border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
            {changes.map((c, i) => (
              <li key={c.title} className="flex flex-col bg-surface p-5">
                <span className="text-xs font-semibold text-ink-3">0{i + 1}</span>
                <span className="figure mt-3 text-4xl">{c.figure}</span>
                <h3 className="mt-3 font-semibold">{c.title}</h3>
                <p className="mt-2 flex-1 text-sm text-ink-2">{c.body}</p>
                <Link href={c.href} className="link mt-4 text-sm font-semibold">
                  Read the details
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap grid grid-cols-1 gap-10 border-b border-rule py-14 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="kicker">Rule changes &amp; deadlines</p>
          <h2 className="display mt-2 text-3xl sm:text-4xl">What changed, and what’s next.</h2>
          <p className="mt-4 max-w-md text-ink-2">
            Nigeria and Ghana both changed how pay is taxed in 2026. We update the calculators when the law changes and show
            the date the rules were last checked on every page.
          </p>
        </div>
        <ol className="timeline space-y-5">
          {TIMELINE.map((t, i) => (
            <li key={i} className={t.when < TODAY ? "is-past" : i === NEXT ? "is-next" : undefined}>
              <p className="flex flex-wrap items-center gap-2 text-sm">
                <span className="font-semibold">{t.label}</span>
                <Flag code={t.code.toLowerCase() as FlagCode} size={18} />
                {i === NEXT && <span className="text-xs font-semibold text-accent">Next deadline</span>}
              </p>
              <p className="mt-1 text-ink-2">
                {t.href ? (
                  <Link className="link" href={t.href}>
                    {t.text}
                  </Link>
                ) : (
                  t.text
                )}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap grid grid-cols-1 gap-10 py-14 md:grid-cols-3">
        <div>
          <p className="kicker">Why trust these numbers</p>
          <h2 className="display mt-2 text-3xl">Checked against the law, not copied from a blog.</h2>
        </div>
        <ul className="space-y-4 text-ink-2 md:col-span-2 md:columns-2 md:gap-10">
          <li className="break-inside-avoid">
            <strong className="text-ink">Every band is shown.</strong> Each result lists the bands your income reached and the
            tax in each one, so you can redo the sum on paper.
          </li>
          <li className="break-inside-avoid">
            <strong className="text-ink">Sources on every page.</strong> Rates come from the Acts and from published summaries by
            PwC, KPMG, EY and payroll providers. Rules last checked {site.rulesChecked}.
          </li>
          <li className="break-inside-avoid">
            <strong className="text-ink">Old and new side by side.</strong> See what you paid under the 2025 rules and what
            changes now.
          </li>
          <li className="break-inside-avoid">
            <strong className="text-ink">Private by design.</strong> Calculations run in your browser. No sign-up, and nothing you
            type is stored.
          </li>
        </ul>
      </section>
    </>
  );
}

function CountryDesk({
  code,
  name,
  law,
  base,
  tools,
  rows,
  footnote,
}: {
  code: string;
  name: string;
  law: string;
  base: string;
  tools: { href: string; label: string; note: string }[];
  rows: { gross: string; net: string; rate: string; href: string }[];
  footnote: string;
}) {
  return (
    <article className="panel flex flex-col">
      <header className="flex items-start justify-between gap-4 border-b border-rule p-5">
        <div>
          <h3 className="display text-3xl">
            <Link href={base} className="no-underline hover:text-accent">
              {name}
            </Link>
          </h3>
          <p className="mt-1 text-sm text-ink-3">{law}</p>
        </div>
        <Flag code={code.toLowerCase() as FlagCode} size={36} />
      </header>
      <ul className="divide-y divide-rule-soft px-5">
        {tools.map((t) => (
          <li key={t.href}>
            <Link href={t.href} className="group flex items-baseline justify-between gap-4 py-3 no-underline">
              <span className="font-semibold group-hover:text-accent group-hover:underline">{t.label}</span>
              <span className="text-right text-xs text-ink-3">{t.note}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-auto border-t border-rule p-5">
        <table className="ledger text-sm">
          <thead>
            <tr>
              <th scope="col" className="kicker">
                Gross
              </th>
              <th scope="col" className="amt kicker">
                Take-home
              </th>
              <th scope="col" className="amt kicker">
                Tax rate
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.href}>
                <td>
                  <Link href={r.href} className="link">
                    {r.gross}
                  </Link>
                </td>
                <td className="amt font-semibold">{r.net}</td>
                <td className="amt text-ink-2">{r.rate}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-2 text-xs text-ink-3">{footnote}</p>
      </div>
    </article>
  );
}
