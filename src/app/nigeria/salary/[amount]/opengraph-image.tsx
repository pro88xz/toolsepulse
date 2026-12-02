import { card, ogSize } from "@/lib/og/card";
import { nigeriaSimple } from "@/lib/tax/nigeria";
import { NG_SALARIES } from "@/lib/salaries";

export const alt = "Salary after tax in Nigeria";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return NG_SALARIES.map((a) => ({ amount: String(a) }));
}

const f = (n: number) => `NGN ${Math.round(n).toLocaleString("en")}`;

export default async function Image({ params }: { params: Promise<{ amount: string }> }) {
  const gross = Number((await params).amount);
  const { now } = nigeriaSimple(gross);
  return card({
    kicker: "Nigeria · 2026 rules",
    title: `${f(gross)} a month after tax:`,
    figure: `${f(now.netAnnual / 12)}`,
    footnote: `PAYE ${f(now.taxAnnual / 12)} · pension 8% · Nigeria Tax Act 2025`,
  });
}
