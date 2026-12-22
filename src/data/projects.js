// The featured project gets the large dark card with the spectrum trace.
export const FEATURED = {
    year: "2026",
    status: "Pre-production",
    name: "RNI Monitor",
    description:
        "Desktop app for radiation field surveys across Argentina. It reads measurement hardware, plots results on a map, keeps data encrypted on disk and syncs when the connection comes back. It's replacing AutoMap RNI for about 50 field technicians.",
    tech: ["Electron", "React", "TypeScript", "Node.js", "Leaflet", "SQLite"],
    links: [{ label: "View source", href: "https://github.com/martinlpc/nir-monitor" }]
};

export const PROJECTS = [
    {
        year: "2025",
        status: "Live",
        name: "Oeisis",
        description:
            "Website for my Oasis tribute band. Built with Astro and React, with SEO and Google Search Console set up.",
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
        description:
            "Radiation mapping software used by ENACOM technicians across the country. It drives GPS receivers, spectrum analyzers and field probes at the same time. RNI Monitor is taking over from it.",
        tech: ["VB.NET", "GPS", "RF instrumentation"],
        links: [{ label: "Source", href: "https://github.com/martinlpc/automaprni" }]
    }
];
