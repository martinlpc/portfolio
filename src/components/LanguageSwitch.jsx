import { useLanguage } from "../i18n/LanguageProvider.jsx";

const OPTIONS = [
    { code: "es", label: "ES", name: "Español" },
    { code: "en", label: "EN", name: "English" }
];

export default function LanguageSwitch() {
    const { lang, setLang, t } = useLanguage();
    return (
        <div role="group" aria-label={t.nav.language} className="flex shrink-0 rounded-full border border-white/20 p-0.5 text-[11px] font-medium">
            {OPTIONS.map(({ code, label, name }) => (
                <button
                    key={code}
                    type="button"
                    lang={code}
                    aria-label={name}
                    aria-pressed={lang === code}
                    onClick={() => setLang(code)}
                    className={`cursor-pointer rounded-full px-[3px] py-0.5 transition-colors min-[340px]:px-1 min-[375px]:px-1.5 sm:px-2 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent ${lang === code ? "bg-white text-[#161617]" : "text-[#d2d2d7] hover:text-white"}`}
                >
                    {label}
                </button>
            ))}
        </div>
    );
}
