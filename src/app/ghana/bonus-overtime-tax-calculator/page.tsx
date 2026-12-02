import type { Metadata } from "next";
import BonusOvertimeCalculator from "@/components/BonusOvertimeCalculator";
import ToolPage from "@/components/ToolPage";
import { sources } from "@/lib/site";

const path = "/ghana/bonus-overtime-tax-calculator";
const title = "Bonus & Overtime Tax Calculator Ghana 2026 — 5% Bonus Rate, Junior Staff Overtime";
const description =
  "Work out tax on a bonus (5% up to 15% of annual basic salary) or on overtime (5% and 10% for qualifying junior staff) in Ghana, with the excess taxed at your PAYE rate.";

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
      code="GH"
      crumbs={[
        { href: "/ghana", label: "Ghana" },
        { href: path, label: "Bonus & overtime tax" },
      ]}
      kicker="Special rates"
      title="Bonus and overtime tax calculator"
      lead="Bonuses and junior-staff overtime get lower tax rates in Ghana, up to a limit. See what you actually keep."
      name="Ghana bonus and overtime tax calculator"
      description={description}
      currency="GHS"
      tool={<BonusOvertimeCalculator />}
      related={[
        { href: "/ghana/paye-calculator", label: "PAYE calculator" },
        { href: "/ghana/payslip-generator", label: "Payslip generator" },
        { href: "/ghana/guides/paye-changes-september-2026", label: "PAYE changes from September 2026" },
      ]}
      sources={[sources.ghBonusKpmg, sources.ghBonusOvertime, sources.ghMercans]}
    >
      <h2>Bonus</h2>
      <ul>
        <li>
          A bonus up to <strong>15% of your annual basic salary</strong> is taxed at a final rate of <strong>5%</strong>.
        </li>
        <li>The 15% limit is for the whole year: earlier bonuses in the same year use it up first.</li>
        <li>Anything above the limit is added to that month’s pay and taxed through PAYE at your normal rates.</li>
      </ul>
      <h2>Overtime</h2>
      <ul>
        <li>
          For qualifying <strong>junior staff</strong>, overtime up to 50% of monthly basic salary is taxed at a final 5%, and
          the part above 50% at 10%.
        </li>
        <li>
          The concession is for junior employees on the employer’s grading whose annual employment income is no more than
          GH₵18,000. A job title alone does not qualify.
        </li>
        <li>Everyone else has overtime taxed as normal pay through PAYE.</li>
      </ul>
      <p>
        PAYE on any excess uses the monthly bands in force from 1 September 2026. Confirm the grading and limits with your
        employer’s payroll team.
      </p>
    </ToolPage>
  );
}
