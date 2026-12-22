export default function ExternalLink({ href, children, ...props }) {
    return <a href={href} target="_blank" rel="noopener" {...props}>{children}</a>;
}
