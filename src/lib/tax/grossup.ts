/**
 * Find the gross pay that produces a target take-home, given any take-home function.
 * Take-home must rise with gross (true for every progressive schedule here, since no band exceeds 100%).
 * Bisection to the nearest 0.01.
 */
export function solveGross(targetNet: number, netOf: (gross: number) => number): number {
  if (!Number.isFinite(targetNet) || targetNet <= 0) return 0;
  let lo = 0;
  let hi = Math.max(1, targetNet * 2);
  for (let i = 0; i < 60 && netOf(hi) < targetNet; i++) hi *= 2;
  for (let i = 0; i < 200 && hi - lo > 0.005; i++) {
    const mid = (lo + hi) / 2;
    if (netOf(mid) < targetNet) lo = mid;
    else hi = mid;
  }
  return Math.round(hi * 100) / 100;
}
