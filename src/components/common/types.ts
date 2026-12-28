import type { ReactNode } from "react";
import type { LinkProps } from "react-router";

export interface ButtonLinkProps extends LinkProps {
    children: ReactNode;
}

export interface HeroProps {
    image: string;
    title: ReactNode;
    highlight: string;
    description: string;
    children?: ReactNode;
}

export interface SectionProps {
    children: ReactNode;
    tone?: string;
    id?: string;
}

export interface FAQProps {
    page?: "home" | "community" | "campus";
}

export interface PhotoProps {
    name: string;
}

export interface SeoProps {
    pathname: string;
}

export interface MotionCardProps extends Pick<
    LinkProps,
    "children" | "className" | "style" | "aria-current" | "onClick"
> {
    to?: LinkProps["to"];
}
