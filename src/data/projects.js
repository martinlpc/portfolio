// status.live adds the "is-live" highlight.
export const PROJECTS = [
    {
        year: "2026",
        status: { label: "Pre-production" },
        name: "RNI Monitor",
        description:
            "Desktop app for nationwide non-ionizing radiation field surveys. Talks to external measurement hardware, plots results on a map, keeps data in encrypted local storage and syncs when back online.",
        tech: ["Electron", "React", "TypeScript", "Node.js", "Leaflet", "SQLite"],
        links: [{ label: "Source", href: "https://github.com/martinlpc/nir-monitor" }]
    },
    {
        year: "2026",
        status: { label: "Live", live: true },
        name: "TaskFlow",
        description:
            "Task management platform with authentication, role-based access and JWT, backed by PostgreSQL via Prisma alongside MongoDB.",
        tech: ["React", "Node.js", "Express", "PostgreSQL", "Prisma", "MongoDB"],
        links: [
            { label: "Visit", href: "https://taskflow-mp.vercel.app" },
            { label: "Source", href: "https://github.com/martinlpc/taskflow" }
        ]
    },
    {
        year: "2025",
        status: { label: "Live", live: true },
        name: "Oeisis",
        description:
            "Statically generated landing page built with Astro and React, tuned for Lighthouse scores and SEO.",
        tech: ["Astro", "React", "Tailwind", "Firebase"],
        links: [
            { label: "Visit", href: "https://oeisis.netlify.app" },
            { label: "Source", href: "https://github.com/martinlpc/oeisis-website" }
        ]
    },
    {
        year: "2016",
        status: { label: "In production" },
        name: "AutoMap RNI",
        description:
            "Radiation mapping software used by ENACOM across the country. Drives GPS receivers, spectrum analyzers and field probes together, and has processed millions of measurement points.",
        tech: ["VB.NET", "GPS", "RF instrumentation", "Desktop"],
        links: [{ label: "Source", href: "https://github.com/martinlpc/automaprni" }]
    }
];
