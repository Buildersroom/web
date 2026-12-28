import { Link } from "react-router";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import type { MotionCardProps } from "./types";

const CardLink = m.create(Link);

const motionProps = {
    initial: { y: 12 },
    whileInView: { y: 0 },
    viewport: { once: true },
    whileHover: { scale: 1.025 },
    transition: { type: "spring", stiffness: 320, damping: 28 },
} as const;

export function MotionCard({ to, children, className = "", ...linkProps }: MotionCardProps) {
    const reduce = useReducedMotion();
    const animation = reduce ? {} : motionProps;
    const classes = "motion-card " + className;
    if (to !== undefined) {
        return (
            <CardLink
                {...animation}
                {...linkProps}
                to={to}
                className={classes}
                whileFocus={reduce ? undefined : motionProps.whileHover}
                whileTap={reduce ? undefined : { scale: 0.985 }}
            >
                {children}
            </CardLink>
        );
    }
    return (
        <m.article {...animation} style={linkProps.style} className={classes}>
            {children}
        </m.article>
    );
}
