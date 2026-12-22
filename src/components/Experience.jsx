import { METRICS, ROLES } from "../data/experience.js";
import Reveal from "./Reveal.jsx";
import Section from "./Section.jsx";

export default function Experience() {
    return (
        <Section id="experience" title="Sixteen years. One regulator. Real stakes.">
            <dl className="grid gap-8 text-center sm:grid-cols-3">
                {METRICS.map(({ value, label }, i) => (
                    <Reveal key={label} delay={i * 100} className="flex flex-col-reverse">
                        <dt className="mt-1 text-[17px] text-muted">{label}</dt>
                        <dd className="text-[56px] leading-tight font-bold tracking-[-0.03em]">{value}</dd>
                    </Reveal>
                ))}
            </dl>
            <Reveal as="ul" className="mt-14 divide-y divide-line overflow-hidden rounded-[20px] border border-line">
                {ROLES.map(({ role, org, period }) => (
                    <li key={period} className="flex flex-wrap justify-between gap-x-4 gap-y-1 bg-white px-7 py-6">
                        <span className="text-[19px] font-semibold">{role}</span>
                        <span className="text-[17px] text-muted">{org} · {period}</span>
                    </li>
                ))}
            </Reveal>
        </Section>
    );
}
