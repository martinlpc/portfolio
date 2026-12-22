import { NAV } from "../data/profile.js";

export default function Navbar() {
    return (
        <header className="sticky top-0 z-10 bg-[#161617]/80 backdrop-blur-xl backdrop-saturate-[1.8]">
            <div className="mx-auto flex h-11 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
                <a href="#top" className="hidden shrink-0 text-sm font-semibold whitespace-nowrap text-surface min-[360px]:inline">Martin Pacheco</a>
                <nav aria-label="Sections" className="ml-auto flex gap-3 text-xs min-[400px]:gap-5 sm:gap-7">
                    {NAV.map(({ href, label }) => (
                        <a key={href} href={href} className="text-[#d2d2d7] transition-colors hover:text-white">{label}</a>
                    ))}
                </nav>
            </div>
        </header>
    );
}
