import { STACK } from "../data/stack.js";

export default function Stack() {
    return (
        <section id="stack" className="mx-auto max-w-5xl px-6 pt-24 sm:pt-30">
            <h2 className="text-center text-4xl font-bold tracking-[-0.03em]">The stack.</h2>
            <dl className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {STACK.map(({ area, items }) => (
                    <div key={area} className="rounded-[20px] bg-surface p-6">
                        <dt className="text-[13px] font-semibold text-muted">{area}</dt>
                        <dd className="mt-1.5 text-[17px] leading-snug">{items}</dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}
