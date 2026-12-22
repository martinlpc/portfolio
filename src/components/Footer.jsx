export default function Footer() {
    return (
        <footer className="border-t border-line bg-surface text-xs text-muted">
            <div className="mx-auto flex max-w-5xl flex-wrap justify-between gap-2 px-6 py-4">
                <span>© {new Date().getFullYear()} Martin Pacheco. Buenos Aires, Argentina.</span>
                <span>There's something in the console.</span>
            </div>
        </footer>
    );
}
