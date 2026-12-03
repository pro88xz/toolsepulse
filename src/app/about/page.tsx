import Link from "next/link";
import type { Metadata } from "next";
import { PageHead } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "ToolsePulse builds clear, checkable pay and tax calculators for Nigeria, Ghana, Kenya, Sierra Leone, Liberia and The Gambia.",
  alternates: { canonical: "/about" },
};

export default function Page() {
  return (
    <div className="wrap">
      <PageHead crumbs={[{ href: "/about", label: "About" }]} title="About ToolsePulse" checked={false} />
      <article className="prose mt-10">
        <p>
          In 2026 both Nigeria and Ghana changed how salaries are taxed. Nigeria replaced its personal income tax law with the
          Nigeria Tax Act 2025; Ghana changed its PAYE bands in September and rebuilt VAT in January. Most calculators online
          were written for the old rules, and few show their working.
        </p>
        <p>
          ToolsePulse exists to fix that. Each calculator shows every band and deduction, lists its sources, and puts the old
          and new rules side by side so you can see what changed for you.
        </p>
        <h2>Principles</h2>
        <ul>
          <li>
            <strong>Show the working.</strong> A number you cannot check is a number you cannot trust.
          </li>
          <li>
            <strong>Cite the source.</strong> Every page links to the law or to a published summary from a recognised firm.
          </li>
          <li>
            <strong>Keep it private.</strong> Calculations run in your browser. There are no accounts and nothing you type is
            stored.
          </li>
          <li>
            <strong>Stay current.</strong> The date the rules were last checked is shown on every calculator.
          </li>
        </ul>
        <p>
          ToolsePulse is independent and is not affiliated with any tax authority. Read the <Link href="/methodology">methodology</Link>,
          or write to <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </article>
    </div>
  );
}
