import { useEffect, useState } from "react";
import { useLanguage } from "../i18n/LanguageProvider.jsx";
import { applyTheme, saveTheme, watchSystemTheme } from "../lib/theme.js";

const MOTION = "transition-[transform,opacity] duration-500 ease-out motion-reduce:transition-none";

// One round button: a sun that morphs into a moon (rays fade, body grows, a "bite" slides in).
export default function ThemeToggle() {
    const { t } = useLanguage();
    const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "light");
    const dark = theme === "dark";

    useEffect(() => { applyTheme(theme); }, [theme]);
    useEffect(() => watchSystemTheme(setTheme), []);

    const toggle = () => {
        const next = dark ? "light" : "dark";
        saveTheme(next);
        setTheme(next);
    };

    return (
        <button
            type="button"
            onClick={toggle}
            aria-label={dark ? t.nav.toLight : t.nav.toDark}
            title={dark ? t.nav.toLight : t.nav.toDark}
            className="grid size-6 shrink-0 sm:size-7 cursor-pointer place-items-center rounded-full border border-white/20 text-[#d2d2d7] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent"
        >
            <svg viewBox="0 0 24 24" aria-hidden="true" className={`size-4 ${MOTION} ${dark ? "rotate-[360deg]" : "rotate-0"}`}>
                <mask id="theme-moon-bite">
                    <rect width="24" height="24" fill="white" />
                    <circle cx="17" cy="7" r="6.5" fill="black" className={MOTION} style={{ transform: dark ? "none" : "translate(9px, -9px)" }} />
                </mask>
                <circle cx="12" cy="12" r="5" fill="currentColor" mask="url(#theme-moon-bite)" className={MOTION} style={{ transformOrigin: "12px 12px", transform: dark ? "scale(1.5)" : "none" }} />
                <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={MOTION} style={{ transformOrigin: "12px 12px", opacity: dark ? 0 : 1, transform: dark ? "scale(0.5)" : "none" }}>
                    <path d="M12 1.5v2M12 20.5v2M1.5 12h2M20.5 12h2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M4.6 19.4L6 18M18 6l1.4-1.4" />
                </g>
            </svg>
        </button>
    );
}
