import { useLanguage } from "../i18n/LanguageProvider.jsx";

export default function Footer() {
    const { t } = useLanguage();
    return (
        <footer className="border-t border-line bg-surface text-xs text-muted">
            <div className="mx-auto flex max-w-5xl flex-wrap justify-between gap-2 px-6 py-4">
                <span>© {new Date().getFullYear()} Martin Pacheco. {t.footer.location}</span>
                <span>{t.footer.console}</span>
            </div>
        </footer>
    );
}
