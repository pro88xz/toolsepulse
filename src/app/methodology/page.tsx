import type { Metadata } from "next";
import { PageHead, Sources } from "@/components/ui";
import { site, sources } from "@/lib/site";

export const metadata: Metadata = {
  title: "Methodology & Sources",
  description: "Exactly how ToolsePulse calculates PAYE, SSNIT and VAT for Nigeria and Ghana, what it assumes, and where each rate comes from.",
  alternates: { canonical: "/methodology" },
};

export default function Page() {
  return (
    <div className="wrap">
      <PageHead
        crumbs={[{ href: "/methodology", label: "Methodology" }]}
        kicker="How we calculate"
        title="Methodology & sources"
        lead={`Every formula the calculators use, the assumptions behind them, and the sources for each rate. Rules last checked ${site.rulesChecked}.`}
        checked={false}
      />
      <article className="prose mt-10">
        <h2>Nigeria — PAYE (from 1 January 2026)</h2>
        <ol>
          <li>Gross income = yearly basic salary plus all cash allowances.</li>
          <li>
            Deductions from pay: 8% pension on basic + housing + transport (or on gross if those are not given); 2.5% National
            Housing Fund on basic salary when entered; health insurance (NHIA) contributions when entered.
          </li>
          <li>
            Reliefs that are not taken from pay: rent relief = the lower of 20% of yearly rent and ₦500,000; life insurance
            premiums; interest on a mortgage for an owner-occupied home.
          </li>
          <li>Taxable income = gross − deductions − reliefs (never below zero).</li>
          <li>
            Tax = bands of the Nigeria Tax Act 2025: first ₦800,000 at 0%, next ₦2,200,000 at 15%, next ₦9,000,000 at 18%, next
            ₦13,000,000 at 21%, next ₦25,000,000 at 23%, above ₦50,000,000 at 25%.
          </li>
          <li>Employees earning the national minimum wage (₦70,000 a month) or less pay no PAYE.</li>
          <li>Take-home = gross − deductions from pay − tax. Monthly figures are yearly figures ÷ 12.</li>
        </ol>
        <h3>The 2025 comparison</h3>
        <p>
          Old-rules figures use the Personal Income Tax Act as it stood in 2025: consolidated relief allowance of ₦200,000 or 1%
          of gross income (whichever is higher) plus 20% of gross income, where gross income excludes pension, NHF, health and
          life insurance; bands of 7%, 11%, 15%, 19%, 21% and 24%; and a minimum tax of 1% of gross income where the banded tax
          is lower.
        </p>

        <h2>Ghana — PAYE and SSNIT</h2>
        <ol>
          <li>Gross pay = monthly basic salary plus taxable cash allowances.</li>
          <li>Employee SSNIT = 5.5% of basic salary, deducted before tax. Employer SSNIT (13% of basic) is shown for information.</li>
          <li>Chargeable income = gross pay − employee SSNIT.</li>
          <li>
            From 1 September 2026 (Act 1178): first GH₵588 at 0%, next GH₵80 at 5%, next GH₵100 at 10%, next GH₵2,900 at 17.5%,
            next GH₵16,000 at 25%, next GH₵30,332 at 30%, above GH₵50,000 at 35%.
          </li>
          <li>
            1 January – 31 August 2026: first GH₵490 at 0%, next GH₵110 at 5%, next GH₵130 at 10%, next GH₵3,166.67 at 17.5%,
            next GH₵16,000 at 25%, next GH₵30,520 at 30%, above GH₵50,416.67 at 35%.
          </li>
          <li>Take-home = gross pay − employee SSNIT − PAYE.</li>
        </ol>

        <h2>VAT</h2>
        <ul>
          <li>Nigeria: 7.5% on the net price.</li>
          <li>Ghana from 1 January 2026: VAT 15% + NHIL 2.5% + GETFund 2.5%, all on the net price — 20% in total.</li>
          <li>Ghana before 2026 (comparison only): NHIL 2.5% + GETFund 2.5% + COVID-19 levy 1% on the net price, then VAT 15% on the price plus levies — 21.9%.</li>
        </ul>

        <h2>What the calculators do not cover</h2>
        <ul>
          <li>Benefits in kind (car, housing, school fees paid by an employer), bonuses taxed separately, overtime rules and arrears.</li>
          <li>Ghana personal reliefs (marriage, children’s education, old age), Tier 3 contributions and the SSNIT maximum insurable earnings.</li>
          <li>Non-resident individuals.</li>
          <li>Self-employment expenses — enter your profit, not your turnover.</li>
        </ul>

        <h2>Testing and updates</h2>
        <p>
          The calculation engine has automated tests, including published worked examples for Ghana’s September 2026 bands and
          hand-checked Nigerian cases. When a rate changes, the engine, the tests and the “rules checked” date change together.
          If you find a mistake, email <a href={`mailto:${site.email}`}>{site.email}</a> with the figures and we will check it.
        </p>
      </article>
      <Sources
        items={[
          sources.ngPwcRates,
          sources.ngPwcDeductions,
          sources.ngRentRelief,
          sources.ngEyAct,
          sources.ghMercans,
          sources.ghAkatua,
          sources.ghVatKpmg,
          sources.ghVatEy,
        ]}
      />
    </div>
  );
}
