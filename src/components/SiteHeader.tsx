import Image from "next/image";
import Link from "next/link";
import Flag, { COUNTRY_NAMES, type FlagCode } from "./Flag";

const nav: { href: string; code: FlagCode }[] = [
  { href: "/nigeria", code: "ng" },
  { href: "/ghana", code: "gh" },
  { href: "/kenya", code: "ke" },
  { href: "/sierra-leone", code: "sl" },
  { href: "/liberia", code: "lr" },
  { href: "/gambia", code: "gm" },
];

export default function SiteHeader() {
  return (
    <header className="border-b border-ink bg-paper">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3 lg:h-16 lg:flex-nowrap lg:py-0">
        <Link href="/" className="flex items-center gap-2.5 no-underline" aria-label="ToolsePulse home">
          <Image src="/icon.svg" alt="" width={30} height={30} unoptimized priority className="h-[30px] w-[30px] rounded-[5px]" />
          <span className="display text-[1.45rem] font-semibold tracking-tight">ToolsePulse</span>
          <span className="kicker hidden xl:inline">Pay &amp; tax · Africa</span>
        </Link>
        <nav aria-label="Countries" className="-mx-1.5 flex w-full items-center justify-between sm:mx-0 sm:w-auto sm:justify-end sm:gap-1">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-label={COUNTRY_NAMES[item.code]}
              title={COUNTRY_NAMES[item.code]}
              className="flex items-center gap-2 rounded-[3px] px-1.5 py-1.5 text-sm font-semibold no-underline hover:bg-accent-soft hover:text-accent xl:px-2.5"
            >
              <Flag code={item.code} />
              <span className="hidden xl:inline">{COUNTRY_NAMES[item.code]}</span>
              <span className="hidden text-xs text-ink-3 sm:inline xl:hidden">{item.code.toUpperCase()}</span>
            </Link>
          ))}
          <Link href="/methodology" className="hidden px-3 py-1.5 text-sm font-semibold no-underline hover:text-accent 2xl:inline">
            Methodology
          </Link>
        </nav>
      </div>
    </header>
  );
}
