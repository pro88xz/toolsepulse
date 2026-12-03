import type { Metadata } from "next";
import { PageHead } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What ToolsePulse collects (very little) and why.",
  alternates: { canonical: "/privacy" },
};

export default function Page() {
  return (
    <div className="wrap">
      <PageHead crumbs={[{ href: "/privacy", label: "Privacy" }]} title="Privacy" checked={false} />
      <article className="prose mt-10">
        <p>Last updated {site.rulesChecked}.</p>
        <h2>What you type</h2>
        <p>
          Salaries, rent and other figures you enter are processed in your browser. They are not sent to or stored on our
          servers. When you copy or share a calculator link, the figures are in the link itself, so anyone you send it to can see
          them.
        </p>
        <h2>Analytics</h2>
        <p>
          We use Google Analytics to count visits and see which pages are useful. It sets cookies and receives information such
          as the pages you view, your approximate location, device and browser. We send it page addresses with the figures
          removed, so it does not receive the amounts you type into a calculator. You can block it with your browser’s
          privacy settings or an extension.
        </p>
        <h2>Contact</h2>
        <p>
          If you email us, we use your message only to reply. Write to <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </article>
    </div>
  );
}
