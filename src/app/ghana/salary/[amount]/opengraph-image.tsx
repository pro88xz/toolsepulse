import { card, ogSize } from "@/lib/og/card";
import { ghanaSimple } from "@/lib/tax/ghana";
import { GH_SALARIES } from "@/lib/salaries";

export const alt = "Salary after tax in Ghana";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return GH_SALARIES.map((a) => ({ amount: String(a) }));
}

const f = (n: number) => `GHS ${n.toLocaleString("en", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export default async function Image({ params }: { params: Promise<{ amount: string }> }) {
  const gross = Number((await params).amount);
  const { now } = ghanaSimple(gross);
  return card({
    kicker: "Ghana · Sept 2026 rates",
    title: `GHS ${gross.toLocaleString("en")} a month after tax:`,
    figure: f(now.netMonthly),
    footnote: `PAYE ${f(now.payeMonthly)} · SSNIT 5.5% · Act 1178`,
  });
}
