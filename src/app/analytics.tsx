import RouteTracker from "./RouteTracker";
import { GA_HOSTS, GA_ID } from "@/lib/analytics";

/**
 * Google Analytics 4, production hostname only.
 * The inline snippet runs before the app hydrates: it defines `gtag`, and only on toolsepulse.co does it
 * configure GA (with automatic page views off) and load gtag.js. Elsewhere — local runs, automated tests,
 * Vercel preview builds — nothing is loaded and nothing is sent. Page views come from RouteTracker.
 */
const snippet = `(function(){window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
if(${JSON.stringify(GA_HOSTS)}.indexOf(location.hostname)<0)return;window.__gaOn=true;
gtag('js',new Date());gtag('config','${GA_ID}',{send_page_view:false});
var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=${GA_ID}';document.head.appendChild(s);})();`;

export default function Analytics() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: snippet }} />
      <RouteTracker />
    </>
  );
}
