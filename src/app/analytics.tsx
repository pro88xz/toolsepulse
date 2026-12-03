import Script from "next/script";
import RouteTracker from "./RouteTracker";

const GA_ID = "G-97D5252R0G";

/**
 * Google Analytics 4.
 * The init snippet is plain inline HTML so `gtag` and its config exist before the app hydrates;
 * gtag.js itself loads after hydration. Page views are sent by RouteTracker, not automatically.
 */
export default function Analytics() {
  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}',{send_page_view:false});`,
        }}
      />
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <RouteTracker />
    </>
  );
}
