// Spanish copy. Same keys as en.js.
export default {
    meta: {
        title: "Martin Pacheco — Ingeniero de software full stack",
        description:
            "Martin Pacheco, ingeniero de software full stack en Buenos Aires. Construyo plataformas web, APIs y aplicaciones de escritorio de punta a punta desde 2010. Abierto a roles senior y de liderazgo, remotos o híbridos."
    },
    nav: {
        label: "Secciones",
        language: "Idioma",
        toDark: "Cambiar a modo oscuro",
        toLight: "Cambiar a modo claro",
        work: "Proyectos",
        experience: "Experiencia",
        about: "Sobre mí",
        contact: "Contacto"
    },
    hero: {
        portraitAlt: "Retrato de Martin Pacheco",
        title: "Software, de punta a punta.",
        lede:
            "Construyo plataformas web, APIs y aplicaciones de escritorio, y tomo las decisiones detrás de ellas: arquitectura, modelo de datos y stack. Desde 2010 en ENACOM, el regulador de comunicaciones de Argentina, muchas veces como único líder técnico.",
        seeWork: "Ver proyectos",
        downloadResume: "Descargar CV"
    },
    work: {
        title: "Proyectos destacados.",
        links: { visit: "Visitar", source: "Código", viewSource: "Ver código" },
        projects: {
            rniMonitor: {
                status: "Preproducción",
                imageAlt: "RNI Monitor: mapa de recorrido de Buenos Aires con el medidor NBM-550 y el GPS conectados",
                description:
                    "Aplicación de escritorio para mediciones de radiación en campo en todo el país. Lee los equipos de medición, muestra los resultados en un mapa, guarda los datos cifrados y sincroniza cuando vuelve la conexión. Está reemplazando a AutoMap RNI para unos 50 técnicos de campo."
            },
            labDb: {
                status: "En desarrollo",
                description:
                    "Sistema web para registrar las tareas, el personal y el inventario de un laboratorio, con fotos, documentos y reportes. Roles de usuario, verificación en dos pasos y auditoría de cambios. Se usa desde celular y PC."
            },
            oeisis: {
                status: "Live",
                description:
                    "Sitio web de mi banda tributo a Oasis. Hecho con Astro y React, con SEO y Google Search Console configurados."
            },
            automapRni: {
                status: "En producción",
                description:
                    "Software de mapeo de radiación que usan los técnicos de ENACOM en todo el país. Controla al mismo tiempo receptores GPS, analizadores de espectro y sondas de campo. RNI Monitor lo está reemplazando."
            }
        }
    },
    experience: {
        title: "Experiencia.",
        metrics: [
            "puntos georreferenciados procesados",
            "instrumentos de medición integrados",
            "técnicos de campo usan mi software"
        ],
        roles: [
            { role: "Software Engineer", org: "ENACOM", period: "2018 – actualidad" },
            { role: "Software Developer", org: "ENACOM", period: "2010 – 2017" }
        ],
        stackTitle: "Stack.",
        stack: [
            { area: "Backend", items: "Node.js, Express, Python, Django, APIs REST, JWT" },
            { area: "Frontend", items: "React, Next.js, TypeScript, JavaScript, HTML, CSS, Tailwind" },
            { area: "Datos", items: "PostgreSQL, MongoDB, SQLite, Prisma, Firebase" },
            { area: "Escritorio", items: "Electron, VB.NET, integración con GPS y analizadores de espectro" },
            { area: "Cloud y DevOps", items: "AWS, Terraform, Kubernetes, Docker, GitHub Actions, Vercel" },
            { area: "Herramientas", items: "Git, agentes de IA para programar, MCPs" }
        ]
    },
    about: {
        title: "Sobre mí.",
        items: [
            {
                title: "Fuera del trabajo",
                text: "En Oeisis, una banda tributo a Oasis, hago de Noel Gallagher: voz y guitarra. También hice el sitio de la banda y me encargo de su SEO y del seguimiento en buscadores."
            },
            {
                title: "Qué busco",
                text: "Un rol senior o de liderazgo, remoto o híbrido. Pasé años cerca del hardware y quiero que mi próximo producto sea web.",
                english: "Inglés C2 · certificado EF SET"
            }
        ]
    },
    contact: {
        title: "Hablemos.",
        subtitle: "Abierto a roles senior y de liderazgo, remotos o híbridos.",
        resumeEn: "CV (EN)",
        resumeEs: "CV (ES)"
    },
    footer: {
        location: "Buenos Aires, Argentina.",
        console: "Hay algo en la consola."
    }
};
