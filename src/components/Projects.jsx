import { PROJECTS } from "../data/projects.js";
import ExternalLink from "./ExternalLink.jsx";
import Section from "./Section.jsx";

export default function Projects() {
    return (
        <Section id="work" number="01" title="Selected work">
            <ol className="entries">
                {PROJECTS.map((p) => (
                    <li key={p.name} className="entry">
                        <div className="entry-meta">
                            <span>{p.year}</span>
                            <span className={p.status.live ? "status is-live" : "status"}>{p.status.label}</span>
                        </div>
                        <div className="entry-body">
                            <h3>{p.name}</h3>
                            <p>{p.description}</p>
                            <p className="tech">{p.tech.join(" · ")}</p>
                            <p className="entry-links">
                                {p.links.map(({ label, href }) => (
                                    <ExternalLink key={href} href={href}>{`${label} ↗`}</ExternalLink>
                                ))}
                            </p>
                        </div>
                    </li>
                ))}
            </ol>
        </Section>
    );
}
