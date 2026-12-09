export const LINKEDIN_PARTNER_ID = "8300449";

// No query strings, hashes, arbitrary URL parameters, or identifying path segments.
export function linkedinPageUrl(href: string): string | null {
  const url = new URL(href);
  if (!/^https?:$/.test(url.protocol)) return null;
  if (/^\/(api|lovable|email|unsubscribe)(\/|$)/.test(url.pathname)) return null;
  const path = url.pathname.split("/").map((part) => {
    let decoded: string;
    try { decoded = decodeURIComponent(part); } catch { return "redacted"; }
    return /@|\d{7,}|[0-9a-f]{8}-[0-9a-f-]{27,}/i.test(decoded) ? "redacted" : part;
  }).join("/");
  return `${url.origin}${path}`;
}

// The vendor runs in an opaque-origin sandbox, never in the site's document.
// It cannot inspect forms, clicks, page titles, storage, parent URLs or referrers.
// Removing the frame stops its timers/listeners on withdrawal, without a reload.
export const LINKEDIN_FRAME_HTML = `<!doctype html><html><head>
<meta name="referrer" content="no-referrer"><title>Bookista</title>
</head><body><script>
Object.defineProperty(document, 'cookie', { get: function () { return ''; }, set: function () {} });
window._linkedin_partner_id = '${LINKEDIN_PARTNER_ID}';
window._linkedin_data_partner_ids = ['${LINKEDIN_PARTNER_ID}'];
window._wait_for_lintrk = true;
var ready = false;
var lastUrl = null;
window.lintrk = function (a, b) { window.lintrk.q.push([a, b]); };
window.lintrk.q = [];
window.addEventListener('message', function (event) {
  if (event.source !== parent || !ready || !event.data || event.data.type !== 'bookista-page') return;
  var url;
  try { url = new URL(event.data.url); } catch (_) { return; }
  if (!/^https?:$/.test(url.protocol) || url.search || url.hash || url.href === lastUrl) return;
  lastUrl = url.href;
  window.lintrk('track', { conversion_url: url.href });
});
var script = document.createElement('script');
script.src = 'https://snap.licdn.com/li.lms-analytics/insight.min.js';
script.referrerPolicy = 'no-referrer';
script.onload = function () {
  // Disable vendor website-action/dwell collection: the app owns page views only.
  if (window.ORIBILI && window.ORIBILI._DEBUG) window.ORIBILI._DEBUG.disableScript();
  ready = true;
  parent.postMessage({ type: 'bookista-linkedin-ready' }, '*');
};
document.head.appendChild(script);
</script></body></html>`;