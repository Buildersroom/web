import * as m from "motion/react-m";
import { heroEntrance } from "@/lib/motion";
import type { HeroProps } from "./types";

export function Hero({ image, title, highlight, description, children }: HeroProps) {
    return (
        <section className="banner" style={{ backgroundImage: "url(/images/" + image + ".png)" }}>
            <div className="wrap">
                <m.div className="copy" {...heroEntrance}>
                    {image === "partner" && <small>Partner with The Builders Room</small>}
                    <h1>
                        {title} <span>{highlight}</span>
                    </h1>
                    <p>{description}</p>
                    {children}
                </m.div>
            </div>
        </section>
    );
}
