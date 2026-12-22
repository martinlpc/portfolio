import { FEATURED, PROJECTS } from "../data/projects.js";
import ExternalLink from "./ExternalLink.jsx";
import Reveal from "./Reveal.jsx";
import Section from "./Section.jsx";
import SpectrumTrace from "./SpectrumTrace.jsx";

function Links({ links, className = "" }) {
    return (
        <p className={`flex flex-wrap gap-5 text-[17px] ${className}`}>
            {links.map(({ label, href }) => (
                <ExternalLink key={href} href={href} className="hover:underline">{`${label} ›`}</ExternalLink>
            ))}
        </p>
    );
}

export default function Projects() {
    return (
        <Section id="work" title="Selected work.">
            {/* Stacked and centered on small screens; text beside the trace from lg up, so it fits short laptop screens. */}
            <Reveal as="article" className="grid items-center gap-8 rounded-[28px] bg-black px-6 py-10 text-center text-surface sm:px-12 lg:grid-cols-[1fr_1.1fr] lg:gap-12 lg:py-12 lg:text-left">
                <div>
                    <p className="text-[15px] font-semibold text-[#a1a1a6]">{FEATURED.year} · {FEATURED.status}</p>
                    <h3 className="mt-2 text-4xl font-bold tracking-[-0.035em] sm:text-[56px] sm:leading-tight">{FEATURED.name}</h3>
                    <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-pretty text-line lg:mx-0 lg:text-[19px]">{FEATURED.description}</p>
                    <Links links={FEATURED.links} className="mt-6 justify-center text-link-dark lg:justify-start" />
                </div>
                <div>
                    <SpectrumTrace className="mx-auto max-w-3xl" />
                    <p className="mt-5 text-[13px] text-subtle">{FEATURED.tech.join(" · ")}</p>
                </div>
            </Reveal>

            <div className="mt-5 grid gap-5 md:grid-cols-2">
                {PROJECTS.map((p, i) => (
                    <Reveal as="article" key={p.name} delay={i * 100} className="flex flex-col gap-2.5 rounded-[28px] bg-surface px-8 py-10 text-center">
                        <p className="text-[13px] font-semibold text-muted">{p.year} · {p.status}</p>
                        <h3 className="text-[32px] font-bold tracking-[-0.025em]">{p.name}</h3>
                        <p className="text-[17px] leading-normal text-ink-2">{p.description}</p>
                        <Links links={p.links} className="mt-2 justify-center text-link" />
                        <p className="mt-auto pt-2 text-[13px] text-muted">{p.tech.join(" · ")}</p>
                    </Reveal>
                ))}
            </div>
        </Section>
    );
}
