import { useLayoutEffect, useRef, useState } from "react";
import { NAV } from "../data/profile.js";
import { useActiveSection } from "../hooks/useActiveSection.js";
import { useLanguage } from "../i18n/LanguageProvider.jsx";
import LanguageSwitch from "./LanguageSwitch.jsx";
import ThemeToggle from "./ThemeToggle.jsx";

export default function Navbar() {
    const { t } = useLanguage();
    const active = useActiveSection(NAV);
    const navRef = useRef(null);
    const linkRefs = useRef({});
    const [pill, setPill] = useState(null);

    // Slide the pill under the active link; re-measure when the nav resizes (fonts, breakpoints).
    useLayoutEffect(() => {
        const measure = () => {
            const link = linkRefs.current[active];
            setPill(link ? { left: link.offsetLeft, width: link.offsetWidth } : null);
        };
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(navRef.current);
        return () => observer.disconnect();
    }, [active, t]); // labels change width with the language

    return (
        <header className="sticky top-0 z-10 bg-[#161617]/80 backdrop-blur-xl backdrop-saturate-[1.8]">
            <div className="mx-auto flex h-11 max-w-5xl items-center justify-between gap-1 px-2 min-[375px]:gap-1.5 min-[375px]:px-3 sm:gap-4 sm:px-6">
                <a href="#top" className="hidden shrink-0 text-sm font-semibold whitespace-nowrap text-[#f5f5f7] sm:inline">Martin Pacheco</a>
                <nav ref={navRef} aria-label={t.nav.label} className="relative ml-auto flex min-[340px]:gap-0.5 text-[11px] min-[400px]:text-xs sm:gap-1">
                    <span
                        aria-hidden="true"
                        className="absolute inset-y-0 rounded-full bg-white/15 transition-[left,width,opacity] duration-300 ease-out motion-reduce:transition-none"
                        style={{ left: pill?.left ?? 0, width: pill?.width ?? 0, opacity: pill ? 1 : 0 }}
                    />
                    {NAV.map((id) => {
                        const isActive = id === active;
                        return (
                            <a
                                key={id}
                                ref={(el) => { linkRefs.current[id] = el; }}
                                href={`#${id}`}
                                aria-current={isActive ? "location" : undefined}
                                className={`relative rounded-full px-0.5 py-1 whitespace-nowrap transition-colors min-[375px]:px-1 min-[430px]:px-1.5 sm:px-3 ${isActive ? "text-white" : "text-[#d2d2d7] hover:text-white"}`}
                            >
                                {t.nav[id]}
                            </a>
                        );
                    })}
                </nav>
                <LanguageSwitch />
                <ThemeToggle />
            </div>
        </header>
    );
}
