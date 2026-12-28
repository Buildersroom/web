import ArrowRightOutline from "@/components/icons/ArrowRightOutline";
import UserPlusBroken from "@/components/icons/UserPlusBroken";
import { Container } from "@/layouts/Container";
import { Link } from "react-router";
import Map from '@/assets/images/hero-map.png';

const marqueeTopics = [
    "Entrepreneurship & Economic Growth",
    "Skills & Human Capital",
    "Innovation & Problem Solving",
    "Access & Inclusion",
    "Pan-African Collaboration",
];

export function HomePage() {
    return (
        <>
            <section 
                className="landing-hero pt-navbar flex flex-col justify-between"
            >
                <Container>
                    <div className="grid grid-cols-[60%_40%] pt-navbar gap-3">
                        <div>

                            {/* header text */}
                            <div>
                                <h1 className="font-grotesque text-display font-bold leading-6xl">For the People Building Africa's Next Chapter.</h1>
                                <p className="w-[70%] text-subtitle font-light">Get the knowledge, connections and opportunities you need through practical cohorts, founder events and a Pan-African network.</p>
                            </div>

                            {/* header cta */}
                            <div className="mt-10 space-x-2">
                                <Link to='/' className="btn-link bg-brand-yellow border-0 text-caption leading-2xs font-medium inline-flex items-center gap-x-1.5 group">
                                    <UserPlusBroken stroke-width="2" className="group-hover:scale-[1.04] transition-all duration-300" />
                                    <span>Join next Cohort</span>
                                </Link>
                                <Link to='/' className="inline-block btn-link border-0  text-caption leading-2xs font-medium inline-flex items-center gap-x-1.5 group">
                                    <span>Join the community</span>
                                    <ArrowRightOutline width="1.2em" height="1.2em" className="group-hover:translate-x-[0.1rem] duration-300 transition-all" />
                                </Link>
                            </div>
                        </div>

                        <div>
                            <div className="md:-mt-10">
                                <img src={Map} className="h-[39.81rem] w-[34.125rem] object-cover scale-[1.1]" />
                            </div>
                        </div>
                    </div>
                </Container>

                {/* marquee */}
                <div className="marquee w-full h-[6.92rem] shadow-[0px_-34px_44px_0px_white]">
                    {[0, 1].map(copy => (
                        <ul key={copy} aria-hidden={copy === 1}>
                            {marqueeTopics.map(topic => (
                                <li key={topic}>{topic}</li>
                            ))}
                        </ul>
                    ))}
                </div>
            </section>
        </>
    )
}