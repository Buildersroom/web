import type { ButtonLinkProps } from "./types";
import { Link } from "react-router";

export function ButtonLink({ children, to, className = "", ...props }: ButtonLinkProps) {
    return (
        <Link
            {...props}
            to={to}
            className={`btn-link bg-brand-yellow border-0 text-caption leading-2xs font-medium inline-flex items-center gap-x-1.5 group ${className}`}
        >
            {children}
        </Link>
    );
}
