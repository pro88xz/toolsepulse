import Link from "next/link";
import Flag from "@/components/Flag";
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { PageHead, Sources } from "@/components/ui";
import { ghanaPaye, GH_BANDS_JAN_2026, GH_BANDS_SEP_2026 } from "@/lib/tax/ghana";
import { cedi, pct } from "@/lib/format";
import { site, sources } from "@/lib/site";

const path = "/ghana/guides/paye-changes-september-2026";
const title = "Ghana PAYE Changes from 1 September 2026 (Act 1178): New Bands Explained";
const description =
  "Ghana's Income Tax (Amendment) Act 2026 raised the tax-free band to GH₵588 and narrowed the middle bands. Old vs new tables and who pays more or less.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, type: "article" },
};

function edges(bands: typeof GH_BANDS_SEP_2026) {
  let from = 0;
  return bands.map((b, i) => {
    const text = Number.isFinite(b.width) ? `${i === 0 ? "First" : "Next"} ${cedi(b.width)}` : `Above ${cedi(from)}`;
    from += b.width;
    return text;
  });
}

const EXAMPLES = [1_000, 2_000, 3_000, 3_817, 5_000, 10_000, 20_000, 60_000];

export default function Page() {
  const sep = edges(GH_BANDS_SEP_2026);
  const jan = edges(GH_BANDS_JAN_2026);
  const examples = EXAMPLES.map((c) => {
    const a = ghanaPaye({ basicMonthly: c, ssnit: false, schedule: "jan-2026" }).payeMonthly;
    const b = ghanaPaye({ basicMonthly: c, ssnit: false, schedule: "sep-2026" }).payeMonthly;
    return { c, a, b };
  });

  return (
    <div className="wrap">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: title,
          description,
          dateModified: site.rulesCheckedISO,
          author: { "@type": "Organization", name: site.name, url: site.url },
          publisher: { "@type": "Organization", name: site.name, url: site.url },
          mainEntityOfPage: `${site.url}${path}`,
        }}
      />
      <PageHead
        crumbs={[
          { href: "/ghana", label: "Ghana" },
          { href: path, label: "PAYE changes, Sept 2026" },
        ]}
        kicker={
          <>
            <Flag code="gh" className="mr-2" /> Guide
          </>
        }
        title="Ghana’s PAYE changes from 1 September 2026"
        lead="The Income Tax (Amendment) Act, 2026 (Act 1178) changed the monthly PAYE bands for resident employees. The rates are the same; the band widths are not."
      />

      <article className="prose mt-10">
        <h2>The short version</h2>
        <ul>
          <li>The tax-free band rose from GH₵490 to GH₵588 a month (GH₵7,056 a year).</li>
          <li>The 5%, 10% and 17.5% bands got narrower, so you reach the 25% band sooner — at GH₵3,668 instead of GH₵3,896.67.</li>
          <li>The 35% band now starts at GH₵50,000 a month, down from GH₵50,416.67.</li>
          <li>Payroll for January to August 2026 uses the old bands; September 2026 onward uses the new ones.</li>
          <li>Your 5.5% SSNIT contribution is still deducted before PAYE.</li>
        </ul>

        <h2>Old and new monthly bands</h2>
        <div className="scroll-x">
          <table>
            <thead>
              <tr>
                <th>Rate</th>
                <th>Jan–Aug 2026</th>
                <th>From 1 Sept 2026</th>
              </tr>
            </thead>
            <tbody>
              {GH_BANDS_SEP_2026.map((b, i) => (
                <tr key={i}>
                  <td>{pct(b.rate)}</td>
                  <td>{jan[i]}</td>
                  <td>{sep[i]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2>Who pays more, who pays less</h2>
        <p>Monthly PAYE on the same chargeable income (pay after SSNIT):</p>
        <div className="scroll-x">
          <table>
            <thead>
              <tr>
                <th>Chargeable / month</th>
                <th>Jan–Aug</th>
                <th>From Sept</th>
                <th>Change</th>
              </tr>
            </thead>
            <tbody>
              {examples.map((e) => (
                <tr key={e.c}>
                  <td>{cedi(e.c)}</td>
                  <td>{cedi(e.a)}</td>
                  <td>{cedi(e.b)}</td>
                  <td>{Math.abs(e.b - e.a) < 0.005 ? "same" : `${e.b < e.a ? "−" : "+"}${cedi(Math.abs(e.b - e.a))}`}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Below about GH₵3,817 of chargeable income a month you pay less, by up to GH₵11.15. Above it you pay a little more:
          GH₵6.00 a month across most of the 25% band, GH₵17.43 in the 30% band, and about GH₵38 at the top. The bigger tax-free
          band helps lower earners most; the narrower middle bands take a little back from everyone else.
        </p>

        <h2>What employers should do</h2>
        <ul>
          <li>Use the new bands for September 2026 payroll onward. July and August pay stay on the old bands.</li>
          <li>Check that payslips show the new tax-free amount of GH₵588.</li>
          <li>Pay over PAYE to the GRA by the 15th of the following month, as before.</li>
        </ul>

        <div className="note mt-8">
          See your own payslip figure in the{" "}
          <Link className="link" href="/ghana/paye-calculator">
            Ghana PAYE calculator
          </Link>
          , which can switch between both sets of rates.
        </div>
      </article>

      <Sources items={[sources.ghMercans, sources.ghAkatua, sources.ghGra]} />
    </div>
  );
}
