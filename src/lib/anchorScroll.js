import { prefersReducedMotion } from "./motion.js";

// In-page links (#work, #contact…) scroll with an ease-in-out curve
// instead of the browser's default smooth scroll, and stop as soon as
// the user scrolls by hand. With Reduce Motion they jump.
const HEADER_OFFSET = 56; // sticky navbar (44px) plus breathing room
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

let frame = 0;

function cancel() {
    cancelAnimationFrame(frame);
    frame = 0;
}

function scrollToY(y, onDone) {
    cancel();
    const max = document.documentElement.scrollHeight - innerHeight;
    const to = Math.max(0, Math.min(y, max));
    const from = scrollY;
    const distance = to - from;

    if (prefersReducedMotion() || Math.abs(distance) < 2) {
        window.scrollTo({ top: to, behavior: "instant" });
        onDone();
        return;
    }

    const duration = 500 + Math.min(Math.abs(distance), 3000) / 3000 * 400; // 500–900ms
    const start = performance.now();
    const step = (now) => {
        const t = Math.min((now - start) / duration, 1);
        window.scrollTo({ top: from + distance * easeInOutCubic(t), behavior: "instant" });
        if (t < 1) frame = requestAnimationFrame(step);
        else { frame = 0; onDone(); }
    };
    frame = requestAnimationFrame(step);
}

function focusWithoutScroll(el) {
    if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
}

export function installAnchorScroll() {
    for (const type of ["wheel", "touchstart", "keydown"]) {
        addEventListener(type, () => frame && cancel(), { passive: true });
    }

    document.addEventListener("click", (event) => {
        if (event.defaultPrevented || event.button !== 0) return;
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const link = event.target.closest('a[href^="#"]');
        const id = link?.getAttribute("href").slice(1);
        const target = id && document.getElementById(id);
        if (!target) return;

        event.preventDefault();
        history.pushState(null, "", `#${id}`);
        const y = id === "top" ? 0 : target.getBoundingClientRect().top + scrollY - HEADER_OFFSET;
        scrollToY(y, () => focusWithoutScroll(target));
    });
}

// The page is rendered by React, so a shared link like /#contact has
// no target when the browser first looks for it.
export function scrollToInitialHash() {
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "instant" });
}
