import { H, W, buildSpectrum } from "../lib/spectrum.js";

const { grid, points, marker } = buildSpectrum(); // seeded: same every render

export default function SpectrumTrace({ className = "" }) {
    return (
        <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" className={`block h-auto w-full ${className}`}>
            <path d={grid} fill="none" stroke="#1d1d1f" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <polyline points={points} fill="none" stroke="var(--color-rf)" strokeWidth="1.6" strokeLinejoin="round" />
            <path d={marker} fill="var(--color-surface)" />
        </svg>
    );
}
