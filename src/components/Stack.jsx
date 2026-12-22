import { STACK } from "../data/stack.js";
import DefinitionList from "./DefinitionList.jsx";
import Section from "./Section.jsx";

export default function Stack() {
    return (
        <Section id="stack" number="03" title="Stack">
            <DefinitionList items={STACK.map(({ area, items }) => ({ term: area, value: items }))} />
        </Section>
    );
}
