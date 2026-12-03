import type { Metadata } from "next";
import { PageHead, Sources } from "@/components/ui";
import { site, sources } from "@/lib/site";

export const metadata: Metadata = {
  title: "Methodology & Sources",
  description: "Exactly how ToolsePulse calculates PAYE, social security and VAT for Nigeria, Ghana, Kenya, Sierra Leone, Liberia and The Gambia, what it assumes, and where each rate comes from.",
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

        <h2>Nigeria — self-employed and freelancers</h2>
        <ol>
          <li>Profit = income from the work − business expenses (never below zero). Income in US dollars is converted at the rate you enter.</li>
          <li>Reliefs: pension contributions, NHF, NHIA, life insurance, mortgage interest on your home, and rent relief (lower of 20% of rent and ₦500,000).</li>
          <li>Tax = the same Nigeria Tax Act 2025 bands as employees, applied to profit − reliefs.</li>
        </ol>

        <h2>Nigeria — pension</h2>
        <p>
          Employee 8% and employer 10% (the minimums under the Pension Reform Act 2014) of basic + housing + transport; both are
          editable. Tax saved = tax on gross pay − tax on gross pay less your contribution, using the 2026 bands.
        </p>

        <h2>Ghana — SSNIT tiers, bonus and overtime</h2>
        <ul>
          <li>SSNIT: 18.5% of basic salary (5.5% employee, 13% employer). Tier 1 receives 13.5%, of which 2.5% goes to NHIS; Tier 2 receives 5%.</li>
          <li>
            Bonus: up to 15% of annual basic salary (year to date) is taxed at a final 5%. The excess is added to that month’s pay
            and the extra PAYE is the difference between PAYE with and without it.
          </li>
          <li>
            Overtime: for junior staff whose annual employment income is no more than GH₵18,000, overtime up to 50% of monthly
            basic is taxed at 5% and the excess at 10%. Otherwise overtime is taxed through PAYE.
          </li>
        </ul>

        <h2>Sierra Leone — PAYE and NASSIT</h2>
        <ol>
          <li>NASSIT: employee 5% and employer 10% of basic salary. The employee share comes off basic salary before tax.</li>
          <li>Allowances are added after deducting the first NLe 600 a month, which is not taxable. Bonus, overtime and other pay are added in full.</li>
          <li>
            Monthly bands: first NLe 600 at 0%, next NLe 600 at 15%, next NLe 600 at 20%, next NLe 600 at 25%, above NLe 2,400 at
            30% — the NRA’s Le 600,000 steps after the 2022 redenomination (Le 1,000 = NLe 1).
          </li>
          <li>The engine reproduces the worked example in the NRA’s 2022 Tax Guide exactly (PAYE of Le 7,321,464).</li>
        </ol>

        <h2>Liberia — income tax</h2>
        <ol>
          <li>Monthly salary × 12, converted to Liberian dollars at the rate you enter if paid in US dollars.</li>
          <li>Bands: first L$70,000 at 0%, next L$130,000 at 5%, next L$600,000 at 15%, above L$800,000 at 25%.</li>
          <li>
            NASSCORP: the employee rate is an input, 4% by default. It is shown as a deduction from pay but not deducted before
            tax, because we have not confirmed that it is.
          </li>
        </ol>

        <h2>Kenya — PAYE, NSSF, SHIF and housing levy</h2>
        <ol>
          <li>
            NSSF from 1 February 2026: 6% of pay up to KES 9,000 (Tier I) plus 6% of pay between KES 9,000 and KES 108,000 (Tier
            II) — at most KES 6,480. The employer pays the same.
          </li>
          <li>SHIF: 2.75% of gross pay, at least KES 300. Affordable Housing Levy: 1.5% of gross pay (employer matches).</li>
          <li>Taxable pay = gross − NSSF − SHIF − housing levy (all deductible since the Tax Laws (Amendment) Act 2024).</li>
          <li>
            Monthly bands: first KES 24,000 at 10%, up to KES 32,333 at 25%, up to KES 500,000 at 30%, up to KES 800,000 at 32.5%,
            above at 35%. Personal relief of KES 2,400 a month is then taken off the tax.
          </li>
          <li>The engine matches the published figure for KES 100,000 gross: PAYE KES 19,308.35 and take-home KES 70,441.65.</li>
        </ol>

        <h2>The Gambia — PAYE</h2>
        <ol>
          <li>Yearly income = monthly gross × 12. No deductions are allowed.</li>
          <li>
            Bands: first D36,000 at 0%, then D10,000 each at 5%, 10%, 15% and 20%, and 25% above D76,000. Monthly PAYE is the
            yearly tax ÷ 12.
          </li>
          <li>
            The engine matches the GRA brochure example for D50,000 a month (the GRA shows D11,333.34 because it rounds each band;
            the exact figure is D11,333.33).
          </li>
          <li>Pension or social security, if entered, is taken from pay after tax.</li>
        </ol>

        <h2>Net to gross</h2>
        <p>
          Gross pay is found by bisection: the calculator tries gross amounts until the take-home under the same rules matches
          your target to within one kobo or pesewa.
        </p>

        <h2>What the calculators do not cover</h2>
        <ul>
          <li>Benefits in kind (car, housing, school fees paid by an employer) and arrears.</li>
          <li>Ghana personal reliefs (marriage, children’s education, old age), Tier 3 contributions and the SSNIT maximum insurable earnings.</li>
          <li>Non-resident individuals.</li>
          <li>VAT registration rules for businesses.</li>
        </ul>

        <h2>Testing and updates</h2>
        <p>
          The calculation engine has 32 automated tests, including the NRA’s Sierra Leone worked example, the GRA’s Gambia example, a published Kenya payslip, published worked
          examples for Ghana’s September 2026 bands, a published Liberia example and hand-checked Nigerian cases. When a rate
          changes, the engine, the tests and the “rules checked” date change together. If you find a mistake, email{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a> with the figures and we will check it.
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
          sources.ghBonusKpmg,
          sources.ghBonusOvertime,
          sources.ghNpra,
          sources.ngPencom,
          sources.slNraGuide,
          sources.slFinanceAct2025,
          sources.lrIncomeTax,
          sources.lrNasscorp,
          sources.kePwcRates,
          sources.kePwcOther,
          sources.kePwcDeductions,
          sources.keKraPaye,
          sources.gmGraBrochure,
          sources.gmGraFaq,
          sources.gmBudget2025,
        ]}
      />
    </div>
  );
}
