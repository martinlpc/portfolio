import { useEffect, useState } from "react";

// The section whose top has crossed 40% of the viewport, or the last
// one once the page is scrolled to the bottom. null while in the hero.
export function useActiveSection(ids) {
    const [active, setActive] = useState(null);

    useEffect(() => {
        let frame = 0;
        const update = () => {
            frame = 0;
            const line = innerHeight * 0.4;
            const atBottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
            let current = null;
            for (const id of ids) {
                const el = document.getElementById(id);
                if (el && el.getBoundingClientRect().top <= line) current = id;
            }
            setActive(atBottom ? ids.at(-1) : current);
        };
        const schedule = () => { frame ||= requestAnimationFrame(update); };

        update();
        addEventListener("scroll", schedule, { passive: true });
        addEventListener("resize", schedule);
        return () => {
            cancelAnimationFrame(frame);
            removeEventListener("scroll", schedule);
            removeEventListener("resize", schedule);
        };
    }, [ids]);

    return active;
}
