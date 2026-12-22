import { useLayoutEffect, useRef, useState } from "react";
import { NAV } from "../data/profile.js";
import { useActiveSection } from "../hooks/useActiveSection.js";

const SECTION_IDS = NAV.map(({ href }) => href.slice(1));

export default function Navbar() {
    const active = useActiveSection(SECTION_IDS);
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
    }, [active]);

    return (
        <header className="sticky top-0 z-10 bg-[#161617]/80 backdrop-blur-xl backdrop-saturate-[1.8]">
            <div className="mx-auto flex h-11 max-w-5xl items-center justify-between gap-3 px-4 sm:gap-4 sm:px-6">
                <a href="#top" className="hidden shrink-0 text-[13px] font-semibold sm:text-sm whitespace-nowrap text-surface min-[370px]:inline">Martin Pacheco</a>
                <nav ref={navRef} aria-label="Sections" className="relative ml-auto flex gap-0.5 text-xs sm:gap-1">
                    <span
                        aria-hidden="true"
                        className="absolute inset-y-0 rounded-full bg-white/15 transition-[left,width,opacity] duration-300 ease-out motion-reduce:transition-none"
                        style={{ left: pill?.left ?? 0, width: pill?.width ?? 0, opacity: pill ? 1 : 0 }}
                    />
                    {NAV.map(({ href, label }) => {
                        const id = href.slice(1);
                        const isActive = id === active;
                        return (
                            <a
                                key={href}
                                ref={(el) => { linkRefs.current[id] = el; }}
                                href={href}
                                aria-current={isActive ? "location" : undefined}
                                className={`relative rounded-full px-1.5 py-1 transition-colors min-[430px]:px-2.5 sm:px-3 ${isActive ? "text-white" : "text-[#d2d2d7] hover:text-white"}`}
                            >
                                {label}
                            </a>
                        );
                    })}
                </nav>
            </div>
        </header>
    );
}
