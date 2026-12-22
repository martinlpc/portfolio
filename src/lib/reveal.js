import { prefersReducedMotion } from "./motion.js";

// One shared observer for every <Reveal>: each element is shown once,
// the first time it scrolls into view, then forgotten.
const callbacks = new WeakMap();
let observer = null;

function getObserver() {
    observer ??= new IntersectionObserver((entries) => {
        for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            callbacks.get(entry.target)?.();
            observer.unobserve(entry.target);
            callbacks.delete(entry.target);
        }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    return observer;
}

export function observeReveal(el, onShow) {
    if (!el) return () => {};
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
        onShow();
        return () => {};
    }
    callbacks.set(el, onShow);
    getObserver().observe(el);
    return () => {
        observer?.unobserve(el);
        callbacks.delete(el);
    };
}
