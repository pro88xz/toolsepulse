const ngn = new Intl.NumberFormat("en-NG", { maximumFractionDigits: 0 });
const ghs = new Intl.NumberFormat("en-GH", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const plain = new Intl.NumberFormat("en", { maximumFractionDigits: 0 });
const two = new Intl.NumberFormat("en", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export type Country = "ng" | "gh" | "sl" | "lr" | "ke" | "gm";

/** ₦386,160 */
export function naira(n: number): string {
  return `₦${ngn.format(Math.round(n))}`;
}

/** GH₵404.60 */
export function cedi(n: number): string {
  return `GH₵${ghs.format(n)}`;
}

/** NLe 1,234.50 (Sierra Leone new leone) */
export function leone(n: number): string {
  return `NLe ${two.format(n)}`;
}

/** L$12,345 (Liberian dollar) */
export function lrd(n: number): string {
  return `L$${plain.format(Math.round(n))}`;
}

/** US$1,234.56 */
export function usd(n: number): string {
  return `US$${two.format(n)}`;
}

/** KES 70,441.65 (Kenyan shilling) */
export function kes(n: number): string {
  return `KES ${two.format(n)}`;
}

/** D11,333.33 (Gambian dalasi) */
export function dalasi(n: number): string {
  return `D${two.format(n)}`;
}

export function money(country: Country, n: number): string {
  if (country === "ng") return naira(n);
  if (country === "gh") return cedi(n);
  if (country === "sl") return leone(n);
  if (country === "ke") return kes(n);
  if (country === "gm") return dalasi(n);
  return lrd(n);
}

/** Short form for headings and links: ₦300k, ₦1.5m, GH₵5,000, NLe 5,000, KES 50,000, D10,000 */
export function moneyShort(country: Country, n: number): string {
  if (country === "gh") return `GH₵${plain.format(n)}`;
  if (country === "sl") return `NLe ${plain.format(n)}`;
  if (country === "lr") return `L$${plain.format(n)}`;
  if (country === "ke") return `KES ${plain.format(n)}`;
  if (country === "gm") return `D${plain.format(n)}`;
  if (n >= 1_000_000) return `₦${+(n / 1_000_000).toFixed(2)}m`;
  if (n >= 1_000) return `₦${+(n / 1_000).toFixed(1)}k`;
  return naira(n);
}

/** Full number with separators, no symbol: 300,000 */
export function num(n: number): string {
  return plain.format(n);
}

export function pct(rate: number, digits = 1): string {
  return `${(rate * 100).toFixed(digits).replace(/\.0+$/, "")}%`;
}

/** Parse user input like "300,000" or "₦ 300000.50". Returns 0 for anything unusable. */
export function parseAmount(raw: string): number {
  const cleaned = raw.replace(/[^0-9.]/g, "");
  const value = Number.parseFloat(cleaned);
  return Number.isFinite(value) && value > 0 ? value : 0;
}

/** Re-format a typed amount with thousands separators, keeping a trailing decimal part. */
export function formatTyped(raw: string): string {
  const cleaned = raw.replace(/[^0-9.]/g, "");
  if (!cleaned) return "";
  const [whole, ...rest] = cleaned.split(".");
  const head = whole ? plain.format(Number(whole)) : "0";
  return rest.length ? `${head}.${rest.join("").slice(0, 2)}` : head;
}
