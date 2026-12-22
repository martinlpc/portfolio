import { METRIC_VALUES } from "../data/experience.js";
import { useLanguage } from "../i18n/LanguageProvider.jsx";
import Reveal from "./Reveal.jsx";
import Section from "./Section.jsx";
import Stack from "./Stack.jsx";

export default function Experience() {
    const { t } = useLanguage();
    return (
        <Section id="experience" title={t.experience.title}>
            <dl className="grid gap-8 text-center sm:grid-cols-3">
                {METRIC_VALUES.map((value, i) => (
                    <Reveal key={value} delay={i * 100} className="flex flex-col-reverse justify-end">
                        <dt className="mt-1 text-[17px] text-muted">{t.experience.metrics[i]}</dt>
                        <dd className="text-[56px] leading-tight font-bold tracking-[-0.03em]">{value}</dd>
                    </Reveal>
                ))}
            </dl>
            <Reveal as="ul" className="mt-14 divide-y divide-line overflow-hidden rounded-[20px] border border-line">
                {t.experience.roles.map(({ role, org, period }) => (
                    <li key={role} className="flex flex-wrap justify-between gap-x-4 gap-y-1 bg-white px-7 py-6">
                        <span className="text-[19px] font-semibold">{role}</span>
                        <span className="text-[17px] text-muted">{org} · {period}</span>
                    </li>
                ))}
            </Reveal>
            <Stack />
        </Section>
    );
}
