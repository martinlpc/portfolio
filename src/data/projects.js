// The featured project gets the large dark card with the spectrum trace.
export const FEATURED = {
    year: "2026",
    status: "Pre-production",
    name: "RNI Monitor",
    description:
        "Nationwide non-ionizing radiation surveys. Live hardware, a map, encrypted local storage — and it syncs when you're back online.",
    tech: ["Electron", "React", "TypeScript", "Node.js", "Leaflet", "SQLite"],
    links: [{ label: "View source", href: "https://github.com/martinlpc/nir-monitor" }]
};

export const PROJECTS = [
    {
        year: "2026",
        status: "Live",
        name: "TaskFlow",
        description: "Task management with authentication, role-based access and JWT.",
        tech: ["React", "Node.js", "PostgreSQL", "Prisma", "MongoDB"],
        links: [
            { label: "Visit", href: "https://taskflow-mp.vercel.app" },
            { label: "Source", href: "https://github.com/martinlpc/taskflow" }
        ]
    },
    {
        year: "2025",
        status: "Live",
        name: "Oeisis",
        description: "A static landing page in Astro and React, tuned for Lighthouse and SEO.",
        tech: ["Astro", "React", "Tailwind", "Firebase"],
        links: [
            { label: "Visit", href: "https://oeisis.netlify.app" },
            { label: "Source", href: "https://github.com/martinlpc/oeisis-website" }
        ]
    },
    {
        year: "2016",
        status: "In production",
        name: "AutoMap RNI",
        description: "Radiation mapping used nationwide. GPS, analyzers and probes in sync.",
        tech: ["VB.NET", "GPS", "RF instrumentation"],
        links: [{ label: "Source", href: "https://github.com/martinlpc/automaprni" }]
    }
];
