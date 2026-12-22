import { H, W, buildSpectrum } from "../lib/spectrum.js";

const { grid, points, marker } = buildSpectrum(); // seeded: same every render

export default function SpectrumTrace({ className = "" }) {
    return (
        <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" className={`block h-auto w-full ${className}`}>
            <path d={grid} fill="none" stroke="rgb(255 255 255 / 0.1)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <polyline points={points} fill="none" stroke="var(--color-rf)" strokeWidth="1.6" strokeLinejoin="round" />
            <path d={marker} fill="#f5f5f7" />
        </svg>
    );
}
