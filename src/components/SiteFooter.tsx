import Link from "next/link";
import { site } from "@/lib/site";

const columns = [
  {
    title: "Nigeria",
    links: [
      { href: "/nigeria/paye-calculator", label: "PAYE & salary calculator" },
      { href: "/nigeria/freelancer-tax-calculator", label: "Freelancer tax calculator" },
      { href: "/nigeria/net-to-gross-calculator", label: "Net to gross" },
      { href: "/nigeria/salary", label: "Salary after tax (monthly)" },
      { href: "/nigeria/salary/per-annum", label: "Salary after tax (per annum)" },
      { href: "/nigeria/payslip-generator", label: "Payslip generator" },
      { href: "/nigeria/pension-calculator", label: "Pension calculator" },
      { href: "/nigeria/vat-calculator", label: "VAT calculator (7.5%)" },
      { href: "/nigeria/guides/tax-act-2025-what-changed", label: "What changed in 2026" },
      { href: "/nigeria/guides/file-2026-tax-return", label: "Filing your 2026 return" },
    ],
  },
  {
    title: "Ghana",
    links: [
      { href: "/ghana/paye-calculator", label: "PAYE & SSNIT calculator" },
      { href: "/ghana/net-to-gross-calculator", label: "Net to gross" },
      { href: "/ghana/salary", label: "Salary after tax table" },
      { href: "/ghana/bonus-overtime-tax-calculator", label: "Bonus & overtime tax" },
      { href: "/ghana/ssnit-calculator", label: "SSNIT calculator" },
      { href: "/ghana/payslip-generator", label: "Payslip generator" },
      { href: "/ghana/vat-calculator", label: "VAT calculator (20%)" },
      { href: "/ghana/guides/paye-changes-september-2026", label: "PAYE changes, Sept 2026" },
      { href: "/ghana/guides/vat-changes-2026", label: "VAT changes, 2026" },
    ],
  },
  {
    title: "Kenya, Sierra Leone, Liberia, The Gambia",
    links: [
      { href: "/sierra-leone/paye-calculator", label: "Sierra Leone PAYE & NASSIT" },
      { href: "/sierra-leone/salary", label: "Sierra Leone salary after tax" },
      { href: "/sierra-leone/net-to-gross-calculator", label: "Sierra Leone net to gross" },
      { href: "/sierra-leone/guides/paye-and-nassit-explained", label: "PAYE and NASSIT explained" },
      { href: "/kenya/paye-calculator", label: "Kenya PAYE & net salary" },
      { href: "/kenya/salary", label: "Kenya salary after tax" },
      { href: "/kenya/net-to-gross-calculator", label: "Kenya net to gross" },
      { href: "/kenya/guides/payslip-deductions-explained", label: "Kenyan payslip deductions" },
      { href: "/liberia/income-tax-calculator", label: "Liberia income tax calculator" },
      { href: "/gambia/paye-calculator", label: "Gambia PAYE calculator" },
      { href: "/gambia/salary", label: "Gambia salary after tax" },
    ],
  },
  {
    title: "ToolsePulse",
    links: [
      { href: "/methodology", label: "Methodology & sources" },
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="no-print mt-20 border-t border-ink bg-paper">
      <div className="wrap grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1fr]">
        <div>
          <p className="display text-xl font-semibold">ToolsePulse</p>
          <p className="mt-2 max-w-xs text-sm text-ink-2">
            Salary, PAYE, VAT and payslip tools for Nigeria, Ghana, Kenya, Sierra Leone, Liberia and The Gambia. Rules last checked {site.rulesChecked}.
          </p>
          <p className="mt-4 max-w-xs text-xs text-ink-3">
            Estimates for planning only. Not tax, legal or financial advice. Confirm with your employer, a tax adviser or the
            tax authority before you file.
          </p>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <p className="kicker mb-3">{col.title}</p>
            <ul className="space-y-2 text-sm">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="no-underline hover:text-accent hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-rule">
        <div className="wrap flex flex-col gap-2 py-5 text-xs text-ink-3 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} ToolsePulse</span>
          <span>Calculations run in your browser. Nothing you type is stored.</span>
        </div>
      </div>
    </footer>
  );
}
