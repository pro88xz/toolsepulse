/**
 * Response for addresses from the retired file-tools site. 410 Gone tells search engines the page was removed
 * on purpose, so they drop it from the index faster than a 404.
 */
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Page removed · ToolsePulse</title>
<style>body{margin:0;font:16px/1.6 system-ui,sans-serif;background:#f6f5f0;color:#15181b}main{max-width:36rem;margin:12vh auto;padding:0 1rem}h1{font:500 2rem/1.15 Georgia,serif}a{color:#0e5a3a}</style></head>
<body><main><p>410 · Removed</p><h1>This page has been retired.</h1><p>ToolsePulse is now a pay and tax site for Nigeria, Ghana, Kenya, Sierra Leone, Liberia and The Gambia.</p>
<p><a href="/">Go to the home page</a> · <a href="/nigeria/paye-calculator">Nigeria salary calculator</a> · <a href="/ghana/paye-calculator">Ghana salary calculator</a></p></main></body></html>`;

export function gone(): Response {
  return new Response(html, {
    status: 410,
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=86400" },
  });
}
