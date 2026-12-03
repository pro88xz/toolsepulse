import Link from "next/link";
import Flag from "@/components/Flag";
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { PageHead, Sources } from "@/components/ui";
import { ghanaVat2025, ghanaVat2026 } from "@/lib/tax/vat";
import { cedi, pct } from "@/lib/format";
import { site, sources } from "@/lib/site";

const path = "/ghana/guides/vat-changes-2026";
const title = "Ghana VAT 2026: New 20% Rate, COVID Levy Removed, GH₵750,000 Threshold";
const description =
  "What Ghana's VAT reform from 1 January 2026 means for prices and businesses: 20% instead of 21.9%, no COVID-19 levy, NHIL and GETFund deductible, higher registration threshold.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, type: "article" },
};

export default function Page() {
  const before = ghanaVat2025(1_000, "add");
  const now = ghanaVat2026(1_000, "add");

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
          { href: path, label: "VAT changes, 2026" },
        ]}
        kicker={
          <>
            <Flag code="gh" className="mr-2" /> Guide
          </>
        }
        title="Ghana’s VAT changes from 1 January 2026"
        lead="Ghana restructured VAT from the start of 2026. The headline: a flat 20% on the same base, instead of a stacked 21.9%."
      />

      <article className="prose mt-10">
        <h2>The short version</h2>
        <ul>
          <li>VAT (15%), NHIL (2.5%) and the GETFund levy (2.5%) are now all charged on the same value — 20% in total.</li>
          <li>The 1% COVID-19 Health Recovery Levy is no longer charged.</li>
          <li>NHIL and GETFund can now be claimed back as input tax, like VAT.</li>
          <li>The VAT flat rate scheme has been repealed.</li>
          <li>The VAT registration threshold rose from GH₵200,000 to GH₵750,000 of turnover a year.</li>
        </ul>

        <h2>Why it used to be 21.9%</h2>
        <p>
          Before 2026, NHIL, GETFund and the COVID-19 levy (6% together) were added to the price first, and 15% VAT was then
          charged on that higher amount. VAT on levies made the real rate 15% × 1.06 + 6% = 21.9%.
        </p>

        <h2>A GH₵1,000 sale, before and after</h2>
        <div className="scroll-x">
          <table>
            <thead>
              <tr>
                <th>Item</th>
                <th>Before 2026</th>
                <th>From 1 Jan 2026</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>NHIL (2.5%)</td>
                <td>{cedi(before.parts[0].amount)}</td>
                <td>{cedi(now.parts[1].amount)}</td>
              </tr>
              <tr>
                <td>GETFund levy (2.5%)</td>
                <td>{cedi(before.parts[1].amount)}</td>
                <td>{cedi(now.parts[2].amount)}</td>
              </tr>
              <tr>
                <td>COVID-19 levy (1%)</td>
                <td>{cedi(before.parts[2].amount)}</td>
                <td>—</td>
              </tr>
              <tr>
                <td>VAT (15%)</td>
                <td>{cedi(before.parts[3].amount)}</td>
                <td>{cedi(now.parts[0].amount)}</td>
              </tr>
              <tr>
                <td>
                  <strong>Total tax</strong>
                </td>
                <td>
                  <strong>
                    {cedi(before.tax)} ({pct(before.totalRate)})
                  </strong>
                </td>
                <td>
                  <strong>
                    {cedi(now.tax)} ({pct(now.totalRate)})
                  </strong>
                </td>
              </tr>
              <tr>
                <td>Price to the customer</td>
                <td>{cedi(before.gross)}</td>
                <td>{cedi(now.gross)}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>To take VAT out of a price</h2>
        <p>
          Divide the VAT-inclusive price by 1.2 to get the price before tax. Of the difference, three quarters is VAT and one
          eighth each is NHIL and GETFund. Example: GH₵120 ÷ 1.2 = GH₵100, so the tax is GH₵20 — GH₵15 VAT, GH₵2.50 NHIL and
          GH₵2.50 GETFund.
        </p>

        <h2>What businesses should check</h2>
        <ul>
          <li>Invoices and point-of-sale systems use 20% on the net value and no longer charge the COVID-19 levy.</li>
          <li>NHIL and GETFund paid on purchases are now claimed as input tax.</li>
          <li>Businesses that used the flat rate scheme need to move to the standard scheme.</li>
          <li>Businesses below the new GH₵750,000 threshold should confirm with the GRA whether they must stay registered.</li>
        </ul>

        <div className="note mt-8">
          Add or remove Ghana VAT on any amount with the{" "}
          <Link className="link" href="/ghana/vat-calculator">
            Ghana VAT calculator
          </Link>
          .
        </div>
      </article>

      <Sources items={[sources.ghVatKpmg, sources.ghVatEy, sources.ghVatThreshold, sources.ghGra]} />
    </div>
  );
}
