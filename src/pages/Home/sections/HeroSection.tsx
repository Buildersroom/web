import * as m from "motion/react-m";
import { heroEntrance } from "@/lib/motion";
import { SolarIcon } from "@/components/icons/SolarIcon";
import ArrowRightOutline from "@/components/icons/ArrowRightOutline";
import { Container } from "@/layouts/Container";
import Map from "@/assets/images/hero-map.png";
import { ButtonLink } from "@/components/common/ButtonLink";
import { marqueeTopics } from "../data/marqueeTopics";
export function HeroSection() {
    return (
        <section className="landing-hero flex flex-col justify-between">
            <Container>
                <div className="home-hero">
                    <m.div {...heroEntrance}>
                        {/* header text */}
                        <div>
                            <h1 className="font-grotesque text-display font-bold leading-7xl">
                                For the People Building Africa's Next Chapter.
                            </h1>
                            <p className="mt-6 max-w-lg text-subtitle font-light">
                                Get the knowledge, connections and opportunities you need through practical
                                cohorts, founder events and a Pan-African network.
                            </p>
                        </div>

                        {/* header cta */}
                        <m.div
                            className="mt-8 actions"
                            {...heroEntrance}
                            transition={{ ...heroEntrance.transition, delay: 0.09 }}
                        >
                            <ButtonLink to="/events#join">
                                <SolarIcon
                                    name="user-plus"
                                    className="group-hover:scale-[1.04] transition-all duration-300"
                                />
                                <span>Join next Cohort</span>
                            </ButtonLink>
                            <ButtonLink to="/communities" className="bg-transparent">
                                <span>Join the community</span>
                                <ArrowRightOutline width="1.2em" height="1.2em" />
                            </ButtonLink>
                        </m.div>
                    </m.div>

                    <div className="hero-map">
                        <img src={Map} alt="" />
                    </div>
                </div>
            </Container>

            {/* marquee */}
            <div className="marquee w-full h-[6.92rem] bg-white/40">
                {[0, 1].map((copy) => (
                    <ul key={copy} aria-hidden={copy === 1}>
                        {marqueeTopics.map((topic) => (
                            <li key={topic}>{topic}</li>
                        ))}
                    </ul>
                ))}
            </div>
        </section>
    );
}
