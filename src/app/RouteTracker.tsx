"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

type Gtag = (...args: unknown[]) => void;

/**
 * Sends exactly one GA4 page_view per page, including client-side navigations.
 *
 * GA's automatic page views are turned off (send_page_view: false) because, with client-side routing, they fired
 * before the new page's title and address were in place, and the calculators' address-bar updates were counted
 * as extra page views. The page address is sent without its query string, so the figures people type into a
 * calculator never reach Google Analytics.
 */
export default function RouteTracker() {
  const pathname = usePathname();

  useEffect(() => {
    // Wait a frame so the new page's <title> is in the document.
    const frame = requestAnimationFrame(() => {
      const w = window as unknown as { gtag?: Gtag; __gaOn?: boolean };
      const gtag = w.gtag;
      if (!gtag || !w.__gaOn) return;
      const page = { page_location: window.location.origin + pathname, page_title: document.title };
      gtag("set", page); // later events on this page (scroll, engagement) use the clean address too
      gtag("event", "page_view", page);
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return null;
}
