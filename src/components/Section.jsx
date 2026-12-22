export default function Section({ id, number, title, children }) {
    return (
        <section id={id} className="section wrap">
            <h2 className="section-title"><span>{number}</span>{title}</h2>
            {children}
        </section>
    );
}
