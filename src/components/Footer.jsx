export default function Footer() {
    return (
        <footer className="site-footer wrap">
            <span>© <span id="year">{new Date().getFullYear()}</span> Martin Pacheco</span>
            <span>There's something in the console.</span>
        </footer>
    );
}
