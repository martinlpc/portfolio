// The inline script in index.html applies the theme before the first paint;
// this module keeps it in sync afterwards. Same storage key in both places.
export const THEME_KEY = "mp_theme";
const systemDark = () => window.matchMedia("(prefers-color-scheme: dark)");

export function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#1c1c1e" : "#f5f5f7");
}

export function savedTheme() {
    try { return localStorage.getItem(THEME_KEY); } catch { return null; }
}

export function saveTheme(theme) {
    try { localStorage.setItem(THEME_KEY, theme); } catch { /* not saved, still switches */ }
}

// Follow the system setting until the visitor picks a theme by hand.
export function watchSystemTheme(onChange) {
    const query = systemDark();
    const listener = (e) => { if (!savedTheme()) onChange(e.matches ? "dark" : "light"); };
    query.addEventListener("change", listener);
    return () => query.removeEventListener("change", listener);
}
