import { card, ogSize } from "@/lib/og/card";
import { sierraLeoneSimple } from "@/lib/tax/sierraLeone";
import { SL_SALARIES } from "@/lib/salaries";

export const alt = "Salary after tax in Sierra Leone";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return SL_SALARIES.map((a) => ({ amount: String(a) }));
}

const f = (n: number) => `NLe ${n.toLocaleString("en", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export default async function Image({ params }: { params: Promise<{ amount: string }> }) {
  const gross = Number((await params).amount);
  const r = sierraLeoneSimple(gross);
  return card({
    kicker: "Sierra Leone",
    title: `NLe ${gross.toLocaleString("en")} a month after tax:`,
    figure: f(r.netMonthly),
    footnote: `PAYE ${f(r.payeMonthly)} · NASSIT 5%`,
  });
}
