// Language-neutral project data; status and description live in src/i18n.
// The featured project gets the large dark card with the spectrum trace.
export const FEATURED = {
    key: "rniMonitor",
    year: "2026",
    name: "RNI Monitor",
    image: { src: "/rni-monitor.jpg", width: 1280, height: 688 },
    tech: ["Electron", "React", "TypeScript", "Node.js", "Leaflet", "SQLite"],
    links: [{ label: "viewSource", href: "https://github.com/martinlpc/nir-monitor" }]
};

export const PROJECTS = [
    {
        key: "labDb",
        year: "2026",
        name: "Laboratorio DB",
        tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Docker"],
        links: []
    },
    {
        key: "oeisis",
        year: "2025",
        name: "Oeisis",
        tech: ["Astro", "React", "Tailwind", "Firebase"],
        links: [
            { label: "visit", href: "https://oeisis.netlify.app" },
            { label: "source", href: "https://github.com/martinlpc/oeisis-website" }
        ]
    },
    {
        key: "automapRni",
        year: "2016",
        name: "AutoMap RNI",
        tech: ["VB.NET", "GPS", "RF instrumentation"],
        links: [{ label: "source", href: "https://github.com/martinlpc/automaprni" }]
    }
];
