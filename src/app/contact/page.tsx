import type { Metadata } from "next";
import { PageHead } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Report a calculation error or get in touch with ToolsePulse.",
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return (
    <div className="wrap">
      <PageHead crumbs={[{ href: "/contact", label: "Contact" }]} title="Contact" checked={false} />
      <article className="prose mt-10">
        <p>
          Email <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
        <h2>Reporting a calculation error</h2>
        <p>
          Please include the country, the figures you entered, the result you expected and where that figure comes from (a
          payslip, your employer’s payroll, a tax authority notice). We check every report against the law and correct the
          engine if we are wrong.
        </p>
        <p>We cannot give personal tax advice. For your own case, speak to your employer’s payroll team, a tax adviser or your tax authority.</p>
      </article>
    </div>
  );
}
