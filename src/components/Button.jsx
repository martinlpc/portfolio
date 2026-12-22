// Apple-style pill link. variant: "filled" | "outline".
const STYLES = {
    filled: "bg-accent text-white hover:bg-accent-hover",
    outline: "border border-link text-link hover:border-accent hover:bg-accent hover:text-white"
};

export default function Button({ variant = "filled", className = "", ...props }) {
    return (
        <a
            className={`inline-block rounded-full px-6 py-3 text-[17px] transition-colors ${STYLES[variant]} ${className}`}
            {...props}
        />
    );
}
