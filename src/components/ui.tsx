import Link from "next/link";
import type { BandRow } from "@/lib/tax/bands";
import { money, pct, type Country } from "@/lib/format";
import { site, type Source } from "@/lib/site";
import JsonLd from "./JsonLd";

export interface Crumb {
  href: string;
  label: string;
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all = [{ href: "/", label: "Home" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb" className="text-sm text-ink-3">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {all.map((c, i) => (
            <li key={c.href} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden="true">/</span>}
              {i === all.length - 1 ? (
                <span aria-current="page" className="text-ink-2">
                  {c.label}
                </span>
              ) : (
                <Link href={c.href} className="no-underline hover:text-accent hover:underline">
                  {c.label}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.label,
            item: `${site.url}${c.href === "/" ? "" : c.href}`,
          })),
        }}
      />
    </>
  );
}

export function PageHead({
  crumbs,
  kicker,
  title,
  lead,
  checked = true,
}: {
  crumbs: Crumb[];
  kicker?: React.ReactNode;
  title: React.ReactNode;
  lead?: React.ReactNode;
  checked?: boolean;
}) {
  return (
    <div className="border-b border-rule pb-8 pt-6">
      <Breadcrumbs items={crumbs} />
      {kicker && <p className="kicker mt-8">{kicker}</p>}
      <h1 className={`display text-[2.1rem] sm:text-5xl ${kicker ? "mt-3" : "mt-8"} max-w-4xl`}>{title}</h1>
      {lead && <p className="mt-4 max-w-2xl text-lg text-ink-2">{lead}</p>}
      {checked && (
        <p className="mt-5 text-xs text-ink-3">
          Rules checked {site.rulesChecked} · <Link href="/methodology" className="link">How we calculate</Link>
        </p>
      )}
    </div>
  );
}

export function Sources({ items, title = "Sources" }: { items: Source[]; title?: string }) {
  return (
    <section className="mt-12 border-t border-rule pt-6" aria-labelledby="sources-h">
      <h2 id="sources-h" className="kicker">
        {title}
      </h2>
      <ol className="mt-3 space-y-2 text-sm text-ink-2">
        {items.map((s) => (
          <li key={s.url}>
            <a href={s.url} className="link" rel="noopener" target="_blank">
              {s.title}
            </a>{" "}
            <span className="text-ink-3">— {s.publisher}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

function bandLabel(row: BandRow, index: number, country: Country) {
  if (!Number.isFinite(row.to)) return `Above ${money(country, row.from)}`;
  const width = row.to - row.from;
  return `${index === 0 ? "First" : "Next"} ${money(country, width)}`;
}

/** Progressive band breakdown. Highlights bands your income reaches. */
export function BandTable({ rows, country, caption }: { rows: BandRow[]; country: Country; caption?: string }) {
  return (
    <div className="scroll-x">
      <table className="bands">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr>
            <th scope="col">Band</th>
            <th scope="col" className="amt">
              Rate
            </th>
            <th scope="col" className="amt">
              Your income in band
            </th>
            <th scope="col" className="amt">
              Tax
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className={r.taxed > 0 ? "live" : "idle"}>
              <td>{bandLabel(r, i, country)}</td>
              <td className="amt">{pct(r.rate)}</td>
              <td className="amt">{money(country, r.taxed)}</td>
              <td className="amt">{money(country, r.tax)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function SectionTitle({ kicker, children, id }: { kicker?: string; children: React.ReactNode; id?: string }) {
  return (
    <div className="mb-5">
      {kicker && <p className="kicker">{kicker}</p>}
      <h2 id={id} className="display mt-1 text-[1.75rem] sm:text-3xl">
        {children}
      </h2>
    </div>
  );
}

export function Disclaimer() {
  return (
    <p className="mt-4 text-xs text-ink-3">
      Estimate for planning. Your employer’s payroll may differ because of benefits in kind, bonuses, arrears or reliefs not
      shown here. Not tax advice.
    </p>
  );
}
