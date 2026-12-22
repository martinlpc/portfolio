import { AVATAR, RESUME } from "../data/profile.js";
import Button from "./Button.jsx";

export default function Hero() {
    return (
        <section className="bg-surface px-6 pt-24 pb-20 text-center sm:pt-28 sm:pb-24">
            <img
                src={AVATAR}
                alt="Portrait of Martin Pacheco"
                width="120" height="120"
                className="mx-auto mb-8 size-[120px] rounded-full object-cover"
            />
            <p className="text-[21px] font-semibold">Martin Pacheco</p>
            <h1 className="mx-auto mt-2 max-w-5xl text-balance text-5xl leading-[1.02] font-bold tracking-[-0.04em] sm:text-7xl lg:text-8xl">
                Software, end to end.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-xl leading-snug text-muted sm:text-2xl">
                Web platforms, APIs and desktop apps — from architecture and data model to the last pixel.
                Full Stack Software Engineer in Buenos Aires since 2010.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
                <Button href="#work">See the work</Button>
                <Button variant="outline" href={RESUME.en} download>Download résumé</Button>
            </div>
        </section>
    );
}
