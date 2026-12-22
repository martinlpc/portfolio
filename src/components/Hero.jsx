import { Fragment } from "react";
import { AVATAR, RESUME } from "../data/profile.js";
import { useLanguage } from "../i18n/LanguageProvider.jsx";
import Button from "./Button.jsx";
import Reveal from "./Reveal.jsx";

export default function Hero() {
    const { lang, t } = useLanguage();
    // Fills the first screen under the navbar, so the edge into the next section sits at the fold.
    return (
        <section className="flex min-h-[calc(100svh-2.75rem)] flex-col justify-center bg-surface px-6 py-14 text-center sm:py-16">
            <Reveal>
            <img
                src={AVATAR}
                alt={t.hero.portraitAlt}
                width="96" height="96"
                className="mx-auto mb-5 size-24 rounded-full object-cover"
            />
            <p className="text-[21px] font-semibold">Martin Pacheco</p>
            <p className="mt-1 text-[15px] text-muted sm:text-[17px]">
                {/* If it wraps, break at the dot, never inside a part. */}
                {t.hero.role.split(" · ").map((part, i) => (
                    <Fragment key={part}>
                        {i > 0 && " · "}
                        <span className="whitespace-nowrap">{part}</span>
                    </Fragment>
                ))}
            </p>
            </Reveal>
            <Reveal as="h1" delay={120} className="mx-auto mt-2 max-w-6xl text-balance text-5xl leading-[1.02] font-bold tracking-[-0.04em] sm:text-7xl lg:text-[80px]">
                {t.hero.title}
            </Reveal>
            <Reveal as="p" delay={240} className="mx-auto mt-5 max-w-3xl text-pretty text-xl leading-snug text-muted sm:text-2xl">
                {t.hero.lede}
            </Reveal>
            <Reveal delay={360} className="mt-8 flex flex-wrap justify-center gap-4">
                <Button href="#work">{t.hero.seeWork}</Button>
                <Button variant="outline" href={RESUME[lang]} download>{t.hero.downloadResume}</Button>
            </Reveal>
        </section>
    );
}
