import type { ComponentProps } from "react";

export function Container({
    children,
    className = "",
    ...props
}: ComponentProps<"div">) {
    return (
        <div className={`w-page mx-auto ${className}`} {...props}>
            { children }
        </div>
    );
}