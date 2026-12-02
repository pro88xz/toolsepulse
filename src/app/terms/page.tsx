import Link from "next/link";
import type { Metadata } from "next";
import { PageHead } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "Terms for using ToolsePulse calculators.",
  alternates: { canonical: "/terms" },
};

export default function Page() {
  return (
    <div className="wrap">
      <PageHead crumbs={[{ href: "/terms", label: "Terms" }]} title="Terms of use" checked={false} />
      <article className="prose mt-10">
        <p>Last updated {site.rulesChecked}.</p>
        <h2>Estimates, not advice</h2>
        <p>
          ToolsePulse calculators give estimates based on the published rules and the assumptions described on the{" "}
          <Link href="/methodology">methodology</Link> page. They are not tax, legal or financial advice, and your actual tax may
          differ. Confirm with your employer, a qualified adviser or the relevant tax authority before you rely on a figure.
        </p>
        <h2>No warranty</h2>
        <p>
          We work to keep the rules current and the calculations correct, but the site is provided as is, without warranty of
          any kind. To the extent the law allows, we are not liable for losses arising from its use.
        </p>
        <h2>Use of the site</h2>
        <p>You may use and share the calculators and results freely. Do not attempt to disrupt the site or misrepresent its content as official.</p>
        <h2>Contact</h2>
        <p>
          Questions: <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </article>
    </div>
  );
}
