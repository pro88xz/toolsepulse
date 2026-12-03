import { card, ogSize } from "@/lib/og/card";
import { kenyaSimple } from "@/lib/tax/kenya";
import { KE_SALARIES } from "@/lib/salaries";

export const alt = "Salary after tax in Kenya";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return KE_SALARIES.map((a) => ({ amount: String(a) }));
}

const f = (n: number) => `KES ${n.toLocaleString("en", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export default async function Image({ params }: { params: Promise<{ amount: string }> }) {
  const gross = Number((await params).amount);
  const r = kenyaSimple(gross);
  return card({
    kicker: "Kenya · 2026",
    title: `KES ${gross.toLocaleString("en")} a month after tax:`,
    figure: f(r.netMonthly),
    footnote: `PAYE ${f(r.payeMonthly)} · NSSF, SHIF, housing levy`,
  });
}
