import { EMAIL, GITHUB, LINKEDIN } from "../data/profile.js";
import DefinitionList from "./DefinitionList.jsx";
import ExternalLink from "./ExternalLink.jsx";
import Section from "./Section.jsx";

const DETAILS = [
    {
        term: "Résumé",
        value: <>
            <a href="cv/Martin_Pacheco_Developer_2026_EN.pdf" download>English (PDF)</a>{", "}
            <a href="cv/Martin_Pacheco_Developer_2026_ES.pdf" download lang="es">Español (PDF)</a>
        </>
    },
    {
        term: "Elsewhere",
        value: <>
            <ExternalLink href={GITHUB}>GitHub</ExternalLink>{", "}
            <ExternalLink href={LINKEDIN}>LinkedIn</ExternalLink>
        </>
    },
    { term: "Location", value: "Buenos Aires, Argentina (UTC−3)" }
];

export default function Contact() {
    return (
        <Section id="contact" number="04" title="Contact">
            <div className="contact">
                <a className="contact-mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
                <DefinitionList items={DETAILS} />
            </div>
        </Section>
    );
}
