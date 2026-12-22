import { H, W, buildSpectrum } from "../lib/spectrum.js";

const { grid, points, marker } = buildSpectrum(); // seeded: same every render

export default function SpectrumTrace() {
    return (
        <figure className="trace wrap" aria-hidden="true">
            <svg id="spectrum" viewBox={`0 0 ${W} ${H}`}>
                <path className="grid" d={grid} />
                <polyline className="line" points={points} />
                <path className="marker" d={marker} />
            </svg>
        </figure>
    );
}
