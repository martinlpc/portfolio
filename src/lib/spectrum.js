// ---------------------------------------------------------------
// Spectrum trace: a spectrum-analyzer sweep with a 10×5 graticule,
// a noisy floor, a handful of carriers and a marker on the peak.
// Seeded, so it renders the same every visit.
// ---------------------------------------------------------------
export const W = 1000;
export const H = 140;
const FLOOR = H - 18;
const CARRIERS = [ // [center x, height, width]
    [95, 22, 9], [180, 46, 4], [300, 30, 14], [430, 88, 5],
    [520, 18, 3], [610, 54, 7], [760, 36, 4], [880, 64, 9]
];

export function buildSpectrum() {
    let seed = 20100901;
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

    const points = [];
    let peak = { x: 0, y: H };
    for (let x = 0; x <= W; x += 2) {
        let y = FLOOR - rand() * 9;
        for (const [cx, h, w] of CARRIERS) {
            y -= h * Math.exp(-((x - cx) ** 2) / (2 * w * w));
        }
        points.push(`${x},${y.toFixed(1)}`);
        if (y < peak.y) peak = { x, y };
    }

    let grid = "";
    for (let i = 0; i <= 10; i++) grid += `M${i * 100} 0V${H}`;
    for (let j = 0; j <= 5; j++) grid += `M0 ${j * 28}H${W}`;

    const { x, y } = peak;
    return {
        grid,
        points: points.join(" "),
        marker: `M${x - 6} ${y - 14}h12l-6 9z`
    };
}
