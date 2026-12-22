import { ABOUT } from "../data/about.js";
import Reveal from "./Reveal.jsx";
import Section from "./Section.jsx";

export default function About() {
    return (
        <Section id="about" title="About me.">
            <div className="grid gap-5 md:grid-cols-2">
                {ABOUT.map(({ title, text }, i) => (
                    <Reveal key={title} delay={i * 100} className="rounded-[28px] bg-surface px-8 py-10">
                        <h3 className="text-[13px] font-semibold text-muted">{title}</h3>
                        <p className="mt-2 text-[21px] leading-snug text-pretty">{text}</p>
                    </Reveal>
                ))}
            </div>
        </Section>
    );
}
