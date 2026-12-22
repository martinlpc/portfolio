import { useEffect, useRef, useState } from "react";
import { observeReveal } from "../lib/reveal.js";

// Fades and lifts its content in the first time it scrolls into view.
// delay (ms) staggers siblings. The motion lives in index.css (.reveal).
export default function Reveal({ as: Tag = "div", delay = 0, className = "", style, children, ...props }) {
    const ref = useRef(null);
    const [shown, setShown] = useState(false);

    useEffect(() => observeReveal(ref.current, () => setShown(true)), []);

    return (
        <Tag
            ref={ref}
            data-shown={shown || undefined}
            className={`reveal ${className}`}
            style={{ ...style, "--reveal-delay": `${delay}ms` }}
            {...props}
        >
            {children}
        </Tag>
    );
}
