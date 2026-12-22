import { useLanguage } from "../i18n/LanguageProvider.jsx";
import Reveal from "./Reveal.jsx";

// Rendered at the end of the Experience section.
export default function Stack() {
    const { t } = useLanguage();
    return (
        <div id="stack" className="mt-20 sm:mt-24">
            <Reveal as="h3" className="text-center text-4xl font-bold tracking-[-0.03em]">{t.experience.stackTitle}</Reveal>
            <dl className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {t.experience.stack.map(({ area, items }, i) => (
                    <Reveal key={i} delay={(i % 3) * 100} className="rounded-[20px] bg-surface p-6">
                        <dt className="text-[13px] font-semibold text-muted">{area}</dt>
                        <dd className="mt-1.5 text-[17px] leading-snug">{items}</dd>
                    </Reveal>
                ))}
            </dl>
        </div>
    );
}
