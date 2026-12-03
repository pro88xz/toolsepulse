import Link from "next/link";
import Flag from "@/components/Flag";
import type { Metadata } from "next";
import VatCalculator from "@/components/VatCalculator";
import { PageHead, Sources } from "@/components/ui";
import { sources } from "@/lib/site";

const title = "Ghana VAT Calculator 2026 — 20% VAT, NHIL & GETFund";
const description =
  "Add or remove Ghana's 20% VAT (15% VAT, 2.5% NHIL, 2.5% GETFund) in force from 1 January 2026, with the old 21.9% figure for comparison.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/ghana/vat-calculator" },
  openGraph: { title, description, url: "/ghana/vat-calculator" },
};

export default function Page() {
  return (
    <div className="wrap">
      <PageHead
        crumbs={[
          { href: "/ghana", label: "Ghana" },
          { href: "/ghana/vat-calculator", label: "VAT calculator" },
        ]}
        kicker={
          <>
            <Flag code="gh" className="mr-2" /> VAT Act 2025 · from 1 January 2026
          </>
        }
        title="Ghana VAT calculator"
        lead="Work out VAT, NHIL and GETFund on any amount at the 20% rate in force since 1 January 2026."
      />
      <div className="mt-8">
        <VatCalculator country="gh" />
      </div>
      <article className="prose mt-16">
        <h2>The formulas</h2>
        <ul>
          <li>
            <strong>Add tax:</strong> total = price × 1.20. Of the tax, 15% of the price is VAT, 2.5% NHIL and 2.5% GETFund.
          </li>
          <li>
            <strong>Remove tax:</strong> price = total ÷ 1.20.
          </li>
        </ul>
        <p>
          Before 2026 the levies were added first and VAT charged on top, for 21.9% in total, plus a 1% COVID-19 levy that no
          longer applies. Read <Link href="/ghana/guides/vat-changes-2026">what changed in 2026</Link>.
        </p>
      </article>
      <Sources items={[sources.ghVatKpmg, sources.ghVatEy, sources.ghVatThreshold]} />
    </div>
  );
}
