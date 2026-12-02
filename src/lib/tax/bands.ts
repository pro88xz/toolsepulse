/** A tax band: `width` of income taxed at `rate` (0.15 = 15%). The last band has width Infinity. */
export interface Band {
  width: number;
  rate: number;
}

export interface BandRow {
  /** Lower edge of the band (inclusive), in the same period as the income. */
  from: number;
  /** Upper edge of the band, or Infinity for the top band. */
  to: number;
  rate: number;
  /** Portion of income that fell inside this band. */
  taxed: number;
  tax: number;
}

export interface BandResult {
  rows: BandRow[];
  tax: number;
  /** Rate applied to the last naira/cedi of income (0 when income is 0). */
  marginalRate: number;
}

/** Round to 2 decimal places, the way a payslip would. */
export function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

/** Apply progressive bands to an income figure. Negative income is treated as 0. */
export function applyBands(income: number, bands: readonly Band[]): BandResult {
  let remaining = Math.max(0, income);
  let from = 0;
  let tax = 0;
  let marginalRate = 0;
  const rows: BandRow[] = [];

  for (const band of bands) {
    const to = from + band.width;
    const taxed = Math.min(remaining, band.width);
    const bandTax = taxed * band.rate;
    rows.push({ from, to, rate: band.rate, taxed: round2(taxed), tax: round2(bandTax) });
    if (taxed > 0) marginalRate = band.rate;
    tax += bandTax;
    remaining -= taxed;
    from = to;
  }

  return { rows, tax: round2(tax), marginalRate };
}

/** Lower and upper edges of each band, for display. */
export function bandEdges(bands: readonly Band[]): { from: number; to: number; width: number; rate: number }[] {
  const out: { from: number; to: number; width: number; rate: number }[] = [];
  let from = 0;
  for (const b of bands) {
    out.push({ from, to: from + b.width, width: b.width, rate: b.rate });
    from += b.width;
  }
  return out;
}
