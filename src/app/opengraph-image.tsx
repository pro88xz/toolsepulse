import { card, ogSize } from "@/lib/og/card";

export const alt = "ToolsePulse — pay and tax calculators for Nigeria and Ghana";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return card({
    kicker: "Nigeria · Ghana · 2026",
    title: "What you really take home under the 2026 tax rules.",
    footnote: "Salary, PAYE and VAT calculators",
  });
}
