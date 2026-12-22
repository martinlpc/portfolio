import { EFSET_CERTIFICATE } from "../data/profile.js";
import { useLanguage } from "../i18n/LanguageProvider.jsx";
import ExternalLink from "./ExternalLink.jsx";
import Reveal from "./Reveal.jsx";
import Section from "./Section.jsx";

export default function About() {
    const { t } = useLanguage();
    return (
        <Section id="about" title={t.about.title}>
            <div className="grid gap-5 md:grid-cols-2">
                {t.about.items.map(({ title, text, english }, i) => (
                    <Reveal key={i} delay={i * 100} className="rounded-[28px] bg-surface px-8 py-10">
                        <h3 className="text-[13px] font-semibold text-muted">{title}</h3>
                        <p className="mt-2 text-[21px] leading-snug text-pretty">{text}</p>
                        {english && (
                            <p className="mt-4 text-[17px] text-link">
                                <ExternalLink href={EFSET_CERTIFICATE} className="hover:underline">{`${english} ›`}</ExternalLink>
                            </p>
                        )}
                    </Reveal>
                ))}
            </div>
        </Section>
    );
}
