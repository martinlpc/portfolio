import { FEATURED, PROJECTS } from "../data/projects.js";
import { useLanguage } from "../i18n/LanguageProvider.jsx";
import ExternalLink from "./ExternalLink.jsx";
import Reveal from "./Reveal.jsx";
import Section from "./Section.jsx";
import SpectrumTrace from "./SpectrumTrace.jsx";

function Links({ links, className = "" }) {
    const { t } = useLanguage();
    return (
        <p className={`flex flex-wrap gap-5 text-[17px] ${className}`}>
            {links.map(({ label, href }) => (
                <ExternalLink key={href} href={href} className="hover:underline">{`${t.work.links[label]} ›`}</ExternalLink>
            ))}
        </p>
    );
}

export default function Projects() {
    const { t } = useLanguage();
    const text = t.work.projects;
    return (
        <Section id="work" title={t.work.title}>
            {/* Stacked and centered on small screens; text beside the trace from lg up, so it fits short laptop screens. */}
            <Reveal as="article" className="grid items-center gap-8 rounded-[28px] bg-feature px-6 py-10 text-center text-[#f5f5f7] sm:px-12 lg:grid-cols-[1.25fr_1fr] lg:gap-12 lg:py-12 lg:text-left">
                <div>
                    <p className="text-[15px] font-semibold text-[#a1a1a6]">{FEATURED.year} · {text[FEATURED.key].status}</p>
                    <h3 className="mt-2 text-4xl font-bold tracking-[-0.035em] sm:text-[56px] sm:leading-tight">{FEATURED.name}</h3>
                    <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-pretty text-[#d2d2d7] lg:mx-0 lg:text-[19px]">{text[FEATURED.key].description}</p>
                    <Links links={FEATURED.links} className="mt-6 justify-center text-link-dark lg:justify-start" />
                </div>
                <div>
                    <img
                        src={FEATURED.image.src}
                        width={FEATURED.image.width}
                        height={FEATURED.image.height}
                        alt={text[FEATURED.key].imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="mx-auto mb-5 h-auto w-full max-w-3xl rounded-xl ring-1 ring-white/10"
                    />
                    <SpectrumTrace className="mx-auto max-w-3xl" />
                    <p className="mt-5 text-[13px] text-subtle">{FEATURED.tech.join(" · ")}</p>
                </div>
            </Reveal>

            <div className="mt-5 grid gap-5 md:grid-cols-2">
                {PROJECTS.map((p, i) => (
                    <Reveal as="article" key={p.key} delay={i * 100} className="flex flex-col gap-2.5 rounded-[28px] bg-surface px-8 py-10 text-center">
                        <p className="text-[13px] font-semibold text-muted">{p.year} · {text[p.key].status}</p>
                        <h3 className="text-[32px] font-bold tracking-[-0.025em]">{p.name}</h3>
                        <p className="text-[17px] leading-normal text-ink-2">{text[p.key].description}</p>
                        <Links links={p.links} className="mt-2 justify-center text-link" />
                        <p className="mt-auto pt-2 text-[13px] text-muted">{p.tech.join(" · ")}</p>
                    </Reveal>
                ))}
            </div>
        </Section>
    );
}
