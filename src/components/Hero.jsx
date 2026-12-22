import { AVATAR, EMAIL, GITHUB, LINKEDIN } from "../data/profile.js";
import ExternalLink from "./ExternalLink.jsx";

export default function Hero() {
    return (
        <section className="intro wrap">
            <div className="intro-text">
                <p className="kicker">Software Engineer · Full Stack · Buenos Aires</p>
                <h1>Martin Pacheco</h1>
                <p className="lede">
                    I design and build software end to end — web platforms, APIs, desktop apps —
                    and take ownership of the decisions behind them: architecture, data model, stack.
                    Since 2010 at ENACOM, Argentina's communications regulator, often as the sole
                    technical lead.
                </p>
                <p className="lede">
                    I'm at home in the messy parts too: hardware integrations, field data,
                    offline-first sync. Open to Software Engineering and Full Stack roles, any domain.
                </p>
                <ul className="intro-links">
                    <li><ExternalLink href={GITHUB}>GitHub ↗</ExternalLink></li>
                    <li><ExternalLink href={LINKEDIN}>LinkedIn ↗</ExternalLink></li>
                    <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
                </ul>
            </div>
            <img className="portrait"
                 src={AVATAR}
                 alt="Portrait of Martin Pacheco"
                 width="176" height="176" />
        </section>
    );
}
