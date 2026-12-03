import Link from "next/link";
import Flag from "@/components/Flag";
import type { Metadata } from "next";
import VatCalculator from "@/components/VatCalculator";
import { PageHead, Sources } from "@/components/ui";
import { sources } from "@/lib/site";

const title = "Nigeria VAT Calculator 2026 — Add or Remove 7.5% VAT";
const description = "Add 7.5% VAT to a price or work out the VAT inside a total, under the Nigeria Tax Act 2025.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/nigeria/vat-calculator" },
  openGraph: { title, description, url: "/nigeria/vat-calculator" },
};

export default function Page() {
  return (
    <div className="wrap">
      <PageHead
        crumbs={[
          { href: "/nigeria", label: "Nigeria" },
          { href: "/nigeria/vat-calculator", label: "VAT calculator" },
        ]}
        kicker={
          <>
            <Flag code="ng" className="mr-2" /> VAT at 7.5%
          </>
        }
        title="Nigeria VAT calculator"
        lead="Add 7.5% VAT to a net price, or take it out of a VAT-inclusive total."
      />
      <div className="mt-8">
        <VatCalculator country="ng" />
      </div>
      <article className="prose mt-16">
        <h2>The formulas</h2>
        <ul>
          <li>
            <strong>Add VAT:</strong> total = price × 1.075. VAT = price × 0.075.
          </li>
          <li>
            <strong>Remove VAT:</strong> price = total ÷ 1.075. VAT = total − price.
          </li>
        </ul>
        <p>
          Example: a ₦100,000 service invoiced with VAT comes to ₦107,500. A ₦107,500 receipt contains ₦7,500 of VAT.
        </p>
        <h2>Not everything carries VAT</h2>
        <p>
          The Nigeria Tax Act 2025 keeps the standard rate at 7.5% but zero-rates or exempts a range of supplies, including
          many basic food items and some medical, educational and other essential goods and services. Check how your item is
          treated before you charge VAT. For income tax on salaries, use the <Link href="/nigeria/paye-calculator">PAYE calculator</Link>.
        </p>
      </article>
      <Sources items={[sources.ngPwcRates, sources.ngEyAct]} />
    </div>
  );
}
