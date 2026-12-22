// English copy. es.js mirrors these keys one to one.
export default {
    meta: {
        title: "Martin Pacheco — Full Stack Software Engineer",
        description:
            "Martin Pacheco, Full Stack Software Engineer in Buenos Aires. Building web platforms, APIs and desktop apps end to end since 2010. Open to senior and lead roles, remote or hybrid."
    },
    nav: {
        label: "Sections",
        language: "Language",
        toDark: "Switch to dark mode",
        toLight: "Switch to light mode",
        work: "Work",
        experience: "Experience",
        about: "About",
        contact: "Contact"
    },
    hero: {
        portraitAlt: "Portrait of Martin Pacheco",
        title: "Software, end to end.",
        lede:
            "I build web platforms, APIs and desktop apps, and I make the calls behind them: architecture, data model and stack. Since 2010 at ENACOM, Argentina's communications regulator, often as the sole technical lead.",
        seeWork: "See the work",
        downloadResume: "Download résumé"
    },
    work: {
        title: "Selected work.",
        links: { visit: "Visit", source: "Source", viewSource: "View source" },
        projects: {
            rniMonitor: {
                status: "Pre-production",
                imageAlt: "RNI Monitor: survey map of Buenos Aires with the NBM-550 meter and GPS connected",
                description:
                    "Desktop app for radiation field surveys across Argentina. It reads measurement hardware, plots results on a map, keeps data encrypted on disk and syncs when the connection comes back. It's replacing AutoMap RNI for about 50 field technicians."
            },
            labDb: {
                status: "In development",
                description:
                    "Web system that tracks a laboratory's tasks, staff and inventory, with photos, documents and reports. User roles, two-factor sign-in and a change audit log. Works on phone and desktop."
            },
            oeisis: {
                status: "Live",
                description:
                    "Website for my Oasis tribute band. Built with Astro and React, with SEO and Google Search Console set up."
            },
            automapRni: {
                status: "In production",
                description:
                    "Radiation mapping software used by ENACOM technicians across the country. It drives GPS receivers, spectrum analyzers and field probes at the same time. RNI Monitor is taking over from it."
            }
        }
    },
    experience: {
        title: "Experience.",
        metrics: [
            "georeferenced points processed",
            "measurement instruments integrated",
            "field technicians using my software"
        ],
        roles: [
            { role: "Software Engineer", org: "ENACOM", period: "2018 – now" },
            { role: "Software Developer", org: "ENACOM", period: "2010 – 2017" }
        ],
        stackTitle: "The stack.",
        stack: [
            { area: "Backend", items: "Node.js, Express, Python, Django, REST APIs, JWT" },
            { area: "Frontend", items: "React, Next.js, TypeScript, JavaScript, HTML, CSS, Tailwind" },
            { area: "Data", items: "PostgreSQL, MongoDB, SQLite, Prisma, Firebase" },
            { area: "Desktop", items: "Electron, VB.NET, GPS and spectrum analyzer integration" },
            { area: "Cloud & DevOps", items: "AWS, Terraform, Kubernetes, Docker, GitHub Actions, Vercel" },
            { area: "Tooling", items: "Git, AI coding agents, MCPs" }
        ]
    },
    about: {
        title: "About me.",
        items: [
            {
                title: "Outside work",
                text: "I play Noel Gallagher in Oeisis, an Oasis tribute band: vocals and guitar. I also built the band's website and keep its SEO and search tracking running."
            },
            {
                title: "What I'm looking for",
                text: "A senior or lead role, remote or hybrid. I've spent years close to hardware, and I'd like my next product to be on the web.",
                english: "English C2 · EF SET certificate"
            }
        ]
    },
    contact: {
        title: "Say hello.",
        subtitle: "Open to senior and lead roles, remote or hybrid.",
        resumeEn: "Résumé (EN)",
        resumeEs: "Résumé (ES)"
    },
    footer: {
        location: "Buenos Aires, Argentina.",
        console: "There's something in the console."
    }
};
