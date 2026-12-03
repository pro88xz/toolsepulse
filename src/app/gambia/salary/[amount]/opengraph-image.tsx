import { card, ogSize } from "@/lib/og/card";
import { gambiaSimple } from "@/lib/tax/gambia";
import { GM_SALARIES } from "@/lib/salaries";

export const alt = "Salary after tax in The Gambia";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return GM_SALARIES.map((a) => ({ amount: String(a) }));
}

const f = (n: number) => `GMD ${n.toLocaleString("en", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export default async function Image({ params }: { params: Promise<{ amount: string }> }) {
  const gross = Number((await params).amount);
  const r = gambiaSimple(gross);
  return card({
    kicker: "The Gambia",
    title: `GMD ${gross.toLocaleString("en")} a month after tax:`,
    figure: f(r.netMonthly),
    footnote: `PAYE ${f(r.payeMonthly)} · GRA bands`,
  });
}
