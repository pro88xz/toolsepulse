/** GA4 measurement ID. Analytics only runs on these hostnames, so local runs, tests and preview builds send nothing. */
export const GA_ID = "G-97D5252R0G";
export const GA_HOSTS = ["toolsepulse.co", "www.toolsepulse.co"];

type Gtag = (...args: unknown[]) => void;

/** Send a GA4 event. A no-op when Analytics is not running (other hostnames, blocked by the browser). */
export function track(name: string, params: Record<string, string | number> = {}): void {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: Gtag; __gaOn?: boolean }).gtag;
  if (!gtag || !(window as unknown as { __gaOn?: boolean }).__gaOn) return;
  gtag("event", name, params);
}

let usedOn: string | undefined;

/**
 * Record that someone used the calculator on this page — once per page, never with the figures typed.
 * Marked as a key event in GA, it turns a session into an "engaged" one, so bounce rate reflects real use.
 */
export function markCalculatorUse(): void {
  if (typeof window === "undefined") return;
  const path = window.location.pathname;
  if (usedOn === path) return;
  usedOn = path;
  track("calculator_use", { calculator: path });
}
