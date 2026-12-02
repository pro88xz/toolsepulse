import Link from "next/link";
import type { Metadata } from "next";
import FreelancerCalculator from "@/components/FreelancerCalculator";
import ToolPage from "@/components/ToolPage";
import { sources } from "@/lib/site";

const path = "/nigeria/freelancer-tax-calculator";
const title = "Freelancer & Self-Employed Tax Calculator Nigeria 2026 (Naira or Dollars)";
const description =
  "Work out income tax on freelance, remote-work or business profit under the Nigeria Tax Act 2025. Paid in dollars? Enter the exchange rate. See what to set aside each month.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path },
};

export default function Page() {
  return (
    <ToolPage
      path={path}
      code="NG"
      crumbs={[
        { href: "/nigeria", label: "Nigeria" },
        { href: path, label: "Freelancer tax calculator" },
      ]}
      kicker="Self-employed · Nigeria Tax Act 2025"
      title="Freelancer & self-employed tax calculator"
      lead="For freelancers, remote workers, creators and sole traders. Enter what you earned and what the work cost you, and see the tax on your profit and how much to set aside each month."
      name="Nigeria freelancer and self-employed tax calculator (2026)"
      description={description}
      currency="NGN"
      tool={<FreelancerCalculator />}
      related={[
        { href: "/nigeria/guides/freelancer-remote-worker-tax", label: "Guide: tax for freelancers and remote workers" },
        { href: "/nigeria/guides/file-2026-tax-return", label: "Filing your 2026 return (due 31 March 2027)" },
        { href: "/nigeria/paye-calculator", label: "Salaried? Use the PAYE calculator" },
        { href: "/nigeria/vat-calculator", label: "VAT calculator (7.5%)" },
      ]}
      sources={[sources.ngPwcRates, sources.ngPwcDeductions, sources.ngFreelancers, sources.ngFiling]}
    >
      <h2>How tax works when you work for yourself</h2>
      <p>
        Freelancers and the self-employed pay personal income tax on <strong>profit</strong>: what clients paid you, minus the
        costs of doing the work. The bands are the same as for employees under the Nigeria Tax Act 2025: the first ₦800,000 of
        taxable income is tax-free, then 15%, 18%, 21%, 23% and 25%.
      </p>
      <ol>
        <li>Add up everything you were paid for the year, in naira.</li>
        <li>Take off business expenses incurred wholly, exclusively, necessarily and reasonably for the work.</li>
        <li>Take off reliefs: pension contributions, NHF, health and life insurance, mortgage interest on your home, and rent relief.</li>
        <li>Apply the bands to what is left.</li>
      </ol>
      <h2>Paid in dollars?</h2>
      <p>
        Income from foreign clients is still your income if you live in Nigeria. Convert each payment to naira at the rate you
        received it, or use a reasonable average for the year, and keep the records (platform statements, bank alerts). Switch
        the calculator to “US dollars” and enter your rate.
      </p>
      <h2>Nobody deducts it for you</h2>
      <p>
        Without an employer running PAYE, the tax is yours to pay. Set the monthly figure aside as you earn, and file your
        return for 2026 with your state tax authority by <strong>31 March 2027</strong>. See{" "}
        <Link href="/nigeria/guides/file-2026-tax-return">how to file</Link>.
      </p>
      <h2>Questions people ask</h2>
      <h3>What counts as a business expense?</h3>
      <p>
        Costs you would not have had without the work: internet and data used for it, a share of equipment repairs, software
        subscriptions, platform and payment fees, a workspace. Personal spending does not count, and you should keep receipts.
      </p>
      <h3>Do I also have to charge VAT?</h3>
      <p>
        That depends on what you sell and your turnover. This calculator covers income tax only. Check with your tax authority
        or an adviser, and use the <Link href="/nigeria/vat-calculator">VAT calculator</Link> if you do charge it.
      </p>
    </ToolPage>
  );
}
