import Reveal from "./Reveal.jsx";

export default function Section({ id, title, subtitle, className = "", children }) {
    return (
        <section id={id} className={`mx-auto max-w-5xl px-6 pt-24 sm:pt-30 ${className}`}>
            <Reveal>
                <h2 className="text-balance text-center text-4xl font-bold tracking-[-0.035em] sm:text-[56px] sm:leading-tight">{title}</h2>
                {subtitle && <p className="mt-2 text-center text-xl text-muted sm:text-[21px]">{subtitle}</p>}
            </Reveal>
            <div className="mt-12">{children}</div>
        </section>
    );
}
