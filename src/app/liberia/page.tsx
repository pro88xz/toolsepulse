import type { Metadata } from "next";
import Flag from "@/components/Flag";
import { PageHead, SectionTitle, Sources } from "@/components/ui";
import { ToolGrid } from "@/components/CountryHub";
import { bandEdges } from "@/lib/tax/bands";
import { LR_BANDS } from "@/lib/tax/liberia";
import { lrd, pct } from "@/lib/format";
import { sources } from "@/lib/site";

const title = "Liberia Income Tax & Salary Calculator 2026 — USD or LRD";
const description =
  "Work out income tax and take-home pay in Liberia, for salaries paid in US or Liberian dollars, with the resident tax bands and NASSCORP.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/liberia" },
  openGraph: { title, description, url: "/liberia" },
};

export default function Page() {
  const bands = bandEdges(LR_BANDS);
  return (
    <div className="wrap">
      <PageHead
        crumbs={[{ href: "/liberia", label: "Liberia" }]}
        kicker={
          <>
            <Flag code="lr" className="mr-2" /> Revenue Code of Liberia
          </>
        }
        title="Liberia pay & tax calculator"
        lead="Income tax and take-home pay for salaries in US dollars or Liberian dollars."
      />
      <div className="mt-10">
        <ToolGrid
          items={[
            { href: "/liberia/income-tax-calculator", label: "Income tax & take-home", note: "USD or LRD salary, exchange rate, NASSCORP." },
            { href: "/sierra-leone/paye-calculator", label: "Sierra Leone PAYE", note: "Working across the border? Sierra Leone in new leones." },
            { href: "/ghana/paye-calculator", label: "Ghana PAYE", note: "Ghana PAYE and SSNIT with the September 2026 bands." },
          ]}
        />
      </div>
      <section className="mt-14 max-w-2xl" aria-labelledby="bands-h">
        <SectionTitle kicker="Resident individuals" id="bands-h">
          Yearly income tax bands
        </SectionTitle>
        <table className="ledger">
          <thead>
            <tr>
              <th scope="col" className="kicker">Yearly taxable income</th>
              <th scope="col" className="amt kicker">Rate</th>
            </tr>
          </thead>
          <tbody>
            {bands.map((b, i) => (
              <tr key={i}>
                <td>{Number.isFinite(b.to) ? `${lrd(b.from)} – ${lrd(b.to)}` : `Above ${lrd(b.from)}`}</td>
                <td className="amt">{pct(b.rate)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-4 text-sm text-ink-2">
          Tax is charged in Liberian dollars. If you are paid in US dollars, the salary is converted at the exchange rate before
          the bands apply, so the rate you use changes the result.
        </p>
      </section>
      <Sources items={[sources.lrIncomeTax, sources.lrNasscorp]} />
    </div>
  );
}
