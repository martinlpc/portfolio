// The <dl class="stack"> layout, shared by Stack and Contact.
export default function DefinitionList({ items }) {
    return (
        <dl className="stack">
            {items.map(({ term, value }) => (
                <div key={term}>
                    <dt>{term}</dt>
                    <dd>{value}</dd>
                </div>
            ))}
        </dl>
    );
}
