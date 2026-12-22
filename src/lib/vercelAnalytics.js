// Vercel Web Analytics. Injected from JS rather than index.html because
// Vite moves the app bundle after any script in <head>, and this one
// must load after trackCompany() has queued its beforeSend hook.
// Only served on Vercel, so skipped in `vite dev`.
export function loadVercelAnalytics() {
    if (!import.meta.env.PROD) return;
    const script = document.createElement("script");
    script.src = "/_vercel/insights/script.js";
    script.defer = true;
    document.head.appendChild(script);
}
