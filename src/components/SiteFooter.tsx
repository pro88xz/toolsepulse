import Link from "next/link";
import { site } from "@/lib/site";

const columns = [
  {
    title: "Nigeria",
    links: [
      { href: "/nigeria/paye-calculator", label: "PAYE & salary calculator" },
      { href: "/nigeria/salary", label: "Salary after tax table" },
      { href: "/nigeria/vat-calculator", label: "VAT calculator (7.5%)" },
      { href: "/nigeria/guides/tax-act-2025-what-changed", label: "What changed in 2026" },
      { href: "/nigeria/guides/file-2026-tax-return", label: "Filing your 2026 return" },
    ],
  },
  {
    title: "Ghana",
    links: [
      { href: "/ghana/paye-calculator", label: "PAYE & SSNIT calculator" },
      { href: "/ghana/salary", label: "Salary after tax table" },
      { href: "/ghana/vat-calculator", label: "VAT calculator (20%)" },
      { href: "/ghana/guides/paye-changes-september-2026", label: "PAYE changes, Sept 2026" },
      { href: "/ghana/guides/vat-changes-2026", label: "VAT changes, 2026" },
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
      <div className="wrap grid grid-cols-1 gap-10 py-12 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <p className="display text-xl font-semibold">ToolsePulse</p>
          <p className="mt-2 max-w-xs text-sm text-ink-2">
            Salary, PAYE and VAT calculators for Nigeria and Ghana. Rules last checked {site.rulesChecked}.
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
