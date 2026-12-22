// ---------------------------------------------------------------
// Internal visit counter (one count per visitor per day, see /api)
// ---------------------------------------------------------------
const COOKIE = "mp_visitor";

export function trackVisit() {
    const existing = document.cookie.match(new RegExp(`(?:^|; )${COOKIE}=([^;]+)`));
    let visitorId = existing?.[1];

    if (!visitorId) {
        if (!crypto.randomUUID) return;
        visitorId = crypto.randomUUID();
        document.cookie = `${COOKIE}=${visitorId}; Max-Age=31536000; Path=/; SameSite=Lax`;
    }

    fetch("/api/visit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ visitorId }),
        keepalive: true
    }).catch(() => {});
}
