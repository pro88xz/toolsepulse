import Link from "next/link";
import Flag from "@/components/Flag";
import type { Metadata } from "next";
import GhanaCalculator from "@/components/GhanaCalculator";
import JsonLd from "@/components/JsonLd";
import { PageHead, Sources } from "@/components/ui";
import { GH_BANDS_JAN_2026, GH_BANDS_SEP_2026 } from "@/lib/tax/ghana";
import { cedi, pct } from "@/lib/format";
import { site, sources } from "@/lib/site";

const title = "Ghana PAYE Calculator 2026 — Net Salary After Tax & SSNIT (New Sept 2026 Rates)";
const description =
  "Calculate your take-home pay in Ghana with the PAYE bands in force from 1 September 2026 (Act 1178) and 5.5% SSNIT. Compare with the January–August 2026 rates.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/ghana/paye-calculator" },
  openGraph: { title, description, url: "/ghana/paye-calculator" },
};

function edges(bands: typeof GH_BANDS_SEP_2026) {
  let from = 0;
  return bands.map((b) => {
    const row = { from, to: from + b.width, width: b.width, rate: b.rate };
    from += b.width;
    return row;
  });
}

export default function Page() {
  const sep = edges(GH_BANDS_SEP_2026);
  const jan = edges(GH_BANDS_JAN_2026);

  return (
    <div className="wrap">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Ghana PAYE and SSNIT calculator (2026)",
          url: `${site.url}/ghana/paye-calculator`,
          applicationCategory: "FinanceApplication",
          operatingSystem: "Any",
          offers: { "@type": "Offer", price: "0", priceCurrency: "GHS" },
          description,
        }}
      />
      <PageHead
        crumbs={[
          { href: "/ghana", label: "Ghana" },
          { href: "/ghana/paye-calculator", label: "PAYE calculator" },
        ]}
        kicker={
          <>
            <Flag code="gh" className="mr-2" /> Income Tax (Amendment) Act 2026
          </>
        }
        title="Ghana salary, PAYE & SSNIT calculator"
        lead="Enter your basic salary and allowances to see your net pay, your SSNIT and PAYE, and how the September 2026 rates compare with January–August."
      />

      <div className="mt-8">
        <GhanaCalculator />
      </div>

      <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <article className="prose">
          <h2>How PAYE is worked out in Ghana</h2>
          <ol>
            <li>
              <strong>Add up your monthly pay</strong> — basic salary plus taxable cash allowances.
            </li>
            <li>
              <strong>Take off your SSNIT</strong> — 5.5% of basic salary. What is left is your chargeable income.
            </li>
            <li>
              <strong>Apply the monthly bands</strong> below. Your employer pays the PAYE over to the GRA by the 15th of the
              following month.
            </li>
          </ol>

          <h2>Monthly PAYE bands, 2026</h2>
          <div className="scroll-x">
            <table>
              <thead>
                <tr>
                  <th>Rate</th>
                  <th>From 1 Sept 2026</th>
                  <th>1 Jan – 31 Aug 2026</th>
                </tr>
              </thead>
              <tbody>
                {sep.map((s, i) => (
                  <tr key={i}>
                    <td>{pct(s.rate)}</td>
                    <td>{Number.isFinite(s.to) ? `${i === 0 ? "First" : "Next"} ${cedi(s.width)}` : `Above ${cedi(s.from)}`}</td>
                    <td>
                      {Number.isFinite(jan[i].to)
                        ? `${i === 0 ? "First" : "Next"} ${cedi(jan[i].width)}`
                        : `Above ${cedi(jan[i].from)}`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            The rates did not change; the band widths did. The tax-free band rose to GH₵588, while the 5%, 10% and 17.5% bands
            got narrower, so people with chargeable income above roughly GH₵3,817 a month pay slightly more. See{" "}
            <Link href="/ghana/guides/paye-changes-september-2026">what changed in September 2026</Link>.
          </p>

          <h2>Questions people ask</h2>
          <h3>Is SSNIT deducted before tax?</h3>
          <p>
            Yes. Your 5.5% SSNIT contribution comes off before PAYE is worked out, so it lowers your tax. Your employer pays a
            further 13% of basic salary, which is not taken from your pay.
          </p>
          <h3>Are allowances taxed?</h3>
          <p>
            Cash allowances such as transport, rent and fuel are taxed like salary, but SSNIT is charged on basic salary only.
            Some benefits in kind (a company car, accommodation) are taxed differently and are not covered here.
          </p>
          <h3>Which rates should I use for my August payslip?</h3>
          <p>
            Pay for January to August 2026 uses the old bands. Pay from September 2026 onward uses the Act 1178 bands. Switch
            between them with the “Tax rates” buttons.
          </p>
        </article>

        <aside className="space-y-6 text-sm">
          <div className="panel p-5">
            <p className="kicker">Quick answers</p>
            <ul className="mt-3 space-y-2">
              {[2_000, 3_000, 5_000, 10_000].map((g) => (
                <li key={g}>
                  <Link className="link" href={`/ghana/salary/${g}`}>
                    GH₵{g.toLocaleString("en")} a month after tax
                  </Link>
                </li>
              ))}
              <li>
                <Link className="link" href="/ghana/salary">
                  All salaries
                </Link>
              </li>
            </ul>
          </div>
          <div className="panel p-5">
            <p className="kicker">Read next</p>
            <ul className="mt-3 space-y-2">
              <li>
                <Link className="link" href="/ghana/guides/paye-changes-september-2026">
                  PAYE changes from 1 September 2026
                </Link>
              </li>
              <li>
                <Link className="link" href="/ghana/guides/vat-changes-2026">
                  Ghana’s new 20% VAT
                </Link>
              </li>
            </ul>
          </div>
        </aside>
      </div>

      <Sources items={[sources.ghMercans, sources.ghAkatua, sources.ghGra]} />
    </div>
  );
}
