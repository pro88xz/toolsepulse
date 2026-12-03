import Image from "next/image";
import Link from "next/link";

const nav = [
  { href: "/nigeria", label: "Nigeria", code: "NG" },
  { href: "/ghana", label: "Ghana", code: "GH" },
  { href: "/sierra-leone", label: "Sierra Leone", code: "SL" },
  { href: "/liberia", label: "Liberia", code: "LR" },
];

export default function SiteHeader() {
  return (
    <header className="border-b border-ink bg-paper">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 no-underline" aria-label="ToolsePulse home">
          <Image src="/icon.svg" alt="" width={30} height={30} unoptimized priority className="h-[30px] w-[30px] rounded-[5px]" />
          <span className="display text-[1.45rem] font-semibold tracking-tight">ToolsePulse</span>
          <span className="kicker hidden sm:inline">Pay &amp; tax · West Africa</span>
        </Link>
        <nav aria-label="Main" className="flex items-center gap-0.5 sm:gap-1">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-label={item.label}
              className="flex items-center gap-2 px-1.5 py-1.5 text-sm font-semibold no-underline hover:text-accent lg:px-2.5"
            >
              <span className="tag">{item.code}</span>
              <span className="hidden lg:inline">{item.label}</span>
            </Link>
          ))}
          <Link href="/methodology" className="hidden px-3 py-1.5 text-sm font-semibold no-underline hover:text-accent xl:inline">
            Methodology
          </Link>
        </nav>
      </div>
    </header>
  );
}
