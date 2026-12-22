import { EXPERIENCE } from "../data/experience.js";
import Section from "./Section.jsx";

export default function Experience() {
    return (
        <Section id="experience" number="02" title="Experience">
            <ol className="entries">
                {EXPERIENCE.map((job) => (
                    <li key={job.period} className="entry">
                        <div className="entry-meta">
                            <span>{job.period}</span>
                        </div>
                        <div className="entry-body">
                            <h3>{job.role}</h3>
                            <p className="org">{job.org}</p>
                            <ul className="points">
                                {job.points.map((point) => <li key={point}>{point}</li>)}
                            </ul>
                        </div>
                    </li>
                ))}
            </ol>
        </Section>
    );
}
