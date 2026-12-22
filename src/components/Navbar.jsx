import { NAV } from "../data/profile.js";

export default function Navbar() {
    return (
        <header className="site-header">
            <div className="wrap">
                <a href="#top" className="brand">Martin Pacheco</a>
                <nav aria-label="Sections">
                    {NAV.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
                </nav>
            </div>
        </header>
    );
}
