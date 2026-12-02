/** Monthly gross salaries that get their own "salary after tax" page. */
export const NG_SALARIES = [
  70_000, 80_000, 100_000, 120_000, 150_000, 180_000, 200_000, 250_000, 300_000, 350_000, 400_000, 450_000,
  500_000, 600_000, 700_000, 750_000, 800_000, 900_000, 1_000_000, 1_200_000, 1_500_000, 1_800_000, 2_000_000,
  2_500_000, 3_000_000, 4_000_000, 5_000_000, 7_500_000, 10_000_000,
] as const;

export const GH_SALARIES = [
  1_000, 1_500, 2_000, 2_500, 3_000, 3_500, 4_000, 4_500, 5_000, 6_000, 7_000, 8_000, 9_000, 10_000, 12_000,
  15_000, 20_000, 25_000, 30_000, 40_000, 50_000, 75_000,
] as const;

export function neighbours(list: readonly number[], amount: number) {
  const i = list.indexOf(amount);
  return { prev: i > 0 ? list[i - 1] : undefined, next: i >= 0 && i < list.length - 1 ? list[i + 1] : undefined };
}
