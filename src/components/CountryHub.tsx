import Link from "next/link";
import { SectionTitle } from "./ui";

export interface HubLink {
  href: string;
  label: string;
  note: string;
}

export function ToolGrid({ items }: { items: HubLink[] }) {
  return (
    <ul className="grid grid-cols-1 gap-px border border-rule bg-rule sm:grid-cols-3">
      {items.map((t) => (
        <li key={t.href} className="bg-surface">
          <Link href={t.href} className="group block h-full p-5 no-underline">
            <span className="display block text-2xl group-hover:text-accent">{t.label}</span>
            <span className="mt-2 block text-sm text-ink-2">{t.note}</span>
            <span className="link mt-4 inline-block text-sm font-semibold">Open</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function GuideList({ items }: { items: HubLink[] }) {
  return (
    <section className="mt-14" aria-labelledby="guides-h">
      <SectionTitle kicker="Guides" id="guides-h">
        Understand the rules
      </SectionTitle>
      <ul className="divide-y divide-rule border-y border-rule">
        {items.map((g) => (
          <li key={g.href}>
            <Link href={g.href} className="group grid grid-cols-1 gap-1 py-4 no-underline sm:grid-cols-[1fr_1.4fr] sm:gap-6">
              <span className="font-semibold group-hover:text-accent group-hover:underline">{g.label}</span>
              <span className="text-sm text-ink-2">{g.note}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
