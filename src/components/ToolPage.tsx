import Link from "next/link";
import Flag, { type FlagCode } from "./Flag";
import JsonLd from "./JsonLd";
import { PageHead, Sources, type Crumb } from "./ui";
import { site, type Source } from "@/lib/site";

export interface AsideLink {
  href: string;
  label: string;
}

/** Standard layout for a calculator or tool page: header, tool, explainer, related links, sources. */
export default function ToolPage({
  path,
  code,
  crumbs,
  kicker,
  title,
  lead,
  name,
  description,
  currency,
  tool,
  children,
  related,
  sources,
}: {
  path: string;
  code: string;
  crumbs: Crumb[];
  kicker: string;
  title: string;
  lead: string;
  name: string;
  description: string;
  currency: string;
  tool: React.ReactNode;
  children?: React.ReactNode;
  related: AsideLink[];
  sources: Source[];
}) {
  return (
    <div className="wrap">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name,
          url: `${site.url}${path}`,
          applicationCategory: "FinanceApplication",
          operatingSystem: "Any",
          offers: { "@type": "Offer", price: "0", priceCurrency: currency },
          description,
        }}
      />
      <PageHead
        crumbs={crumbs}
        kicker={
          <>
            <Flag code={code.toLowerCase() as FlagCode} className="mr-2" /> {kicker}
          </>
        }
        title={title}
        lead={lead}
      />
      <div className="mt-8">{tool}</div>
      <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <article className="prose">{children}</article>
        <aside className="text-sm">
          <div className="panel p-5">
            <p className="kicker">Related</p>
            <ul className="mt-3 space-y-2">
              {related.map((l) => (
                <li key={l.href}>
                  <Link className="link" href={l.href}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
      <Sources items={sources} />
    </div>
  );
}
