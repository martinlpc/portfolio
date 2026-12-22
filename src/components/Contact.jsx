import { EMAIL, GITHUB, LINKEDIN, RESUME } from "../data/profile.js";
import { useLanguage } from "../i18n/LanguageProvider.jsx";
import Button from "./Button.jsx";
import ExternalLink from "./ExternalLink.jsx";
import Reveal from "./Reveal.jsx";

export default function Contact() {
    const { t } = useLanguage();
    return (
        <section id="contact" className="mt-24 bg-surface px-6 py-24 text-center sm:mt-30">
            <Reveal>
            <h2 className="text-5xl font-bold tracking-[-0.04em] sm:text-[64px]">{t.contact.title}</h2>
            <p className="mt-4 mb-8 text-xl text-muted sm:text-[21px]">
                {t.contact.subtitle}
            </p>
            <Button href={`mailto:${EMAIL}`}>{EMAIL}</Button>
            <p className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[17px] text-link">
                <a href={RESUME.en} download className="hover:underline">{t.contact.resumeEn}</a>
                <a href={RESUME.es} download className="hover:underline">{t.contact.resumeEs}</a>
                <ExternalLink href={GITHUB} className="hover:underline">GitHub</ExternalLink>
                <ExternalLink href={LINKEDIN} className="hover:underline">LinkedIn</ExternalLink>
            </p>
            </Reveal>
        </section>
    );
}
