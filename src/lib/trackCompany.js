// ---------------------------------------------------------------
// Company tracking for links shared with companies:
//   https://martin-pacheco.vercel.app/?ref=acme
// The ref is kept in sessionStorage (it survives reloads and the URL
// cleanup below) and reported to Vercel Web Analytics two ways:
//   - every pageview is rewritten to /from/<company>, so it shows up
//     in the Pages panel (works on the Hobby plan);
//   - one "company_visit" custom event per session (Pro plan).
// Must run before /_vercel/insights/script.js, which index.html loads
// after the app bundle.
// ---------------------------------------------------------------
const KEY = "mp_company";
const SENT = "mp_company_sent";

const clean = (value) =>
    (value || "").toLowerCase().trim().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40);

export function trackCompany() {
    window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };

    let company = null;
    try {
        const params = new URLSearchParams(location.search);
        const fromUrl = clean(params.get("ref") || params.get("utm_source"));
        if (fromUrl) sessionStorage.setItem(KEY, fromUrl);
        company = sessionStorage.getItem(KEY);

        // Drop the param from the address bar so it isn't visible or copied along.
        if (params.has("ref")) {
            params.delete("ref");
            const query = params.toString();
            history.replaceState(null, "", location.pathname + (query ? `?${query}` : "") + location.hash);
        }
    } catch {
        return; // sessionStorage blocked (privacy mode, etc.)
    }
    if (!company) return;

    window.va("beforeSend", (event) => {
        const url = new URL(event.url);
        if (!url.pathname.startsWith("/from/")) {
            url.pathname = `/from/${company}${url.pathname === "/" ? "" : url.pathname}`;
        }
        return { ...event, url: url.toString() };
    });

    if (!sessionStorage.getItem(SENT)) {
        sessionStorage.setItem(SENT, "1");
        window.va("event", { name: "company_visit", data: { company } });
    }
}
