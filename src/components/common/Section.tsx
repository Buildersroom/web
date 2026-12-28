import type { SectionProps } from "./types";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";

export function Section({ children, tone = "", id }: SectionProps) {
    const reduce = useReducedMotion();
    return (
        <section className={"content-section " + tone} id={id}>
            <m.div
                className="wrap"
                initial={reduce ? false : { y: 22 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: "easeOut" }}
            >
                {children}
            </m.div>
        </section>
    );
}
