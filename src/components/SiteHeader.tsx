import Link from "next/link";

const nav = [
  { href: "/nigeria", label: "Nigeria", code: "NG" },
  { href: "/ghana", label: "Ghana", code: "GH" },
];

export default function SiteHeader() {
  return (
    <header className="border-b border-ink bg-paper">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-baseline gap-3 no-underline" aria-label="ToolsePulse home">
          <span className="display text-[1.45rem] font-semibold tracking-tight">ToolsePulse</span>
          <span className="kicker hidden sm:inline">Pay &amp; tax · West Africa</span>
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1 sm:gap-2">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-2 px-2 py-1.5 text-sm font-semibold no-underline hover:text-accent sm:px-3"
            >
              <span className="tag">{item.code}</span>
              <span className="hidden sm:inline">{item.label}</span>
            </Link>
          ))}
          <Link href="/methodology" className="hidden px-3 py-1.5 text-sm font-semibold no-underline hover:text-accent md:inline">
            Methodology
          </Link>
        </nav>
      </div>
    </header>
  );
}
