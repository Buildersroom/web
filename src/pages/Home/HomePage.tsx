import ArrowRightOutline from "@/components/icons/ArrowRightOutline";
import UserPlusBroken from "@/components/icons/UserPlusBroken";
import { Container } from "@/layouts/Container";
import Map from '@/assets/images/hero-map.png';
import Pattern from '@/assets/images/pattern.png';
import BenefitCard from "./components/BenefitCard";
import { benefits } from "./data/benefit";
import CommunityImage from '@/assets/images/community.png';
import { ButtonLink } from "@/components/common/ButtonLink";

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
                                <h1 className="font-grotesque text-display font-bold leading-7xl">For the People Building Africa's Next Chapter.</h1>
                                <p className="w-[70%] text-subtitle font-light">Get the knowledge, connections and opportunities you need through practical cohorts, founder events and a Pan-African network.</p>
                            </div>

                            {/* header cta */}
                            <div className="mt-8 space-x-2">
                                <ButtonLink to='/'>
                                    <UserPlusBroken stroke-width="2" className="group-hover:scale-[1.04] transition-all duration-300" />
                                    <span>Join next Cohort</span>
                                </ButtonLink>
                                <ButtonLink to='/' className="bg-transparent">
                                    <span>Join the community</span>
                                    <ArrowRightOutline width="1.2em" height="1.2em" className="group-hover:translate-x-[0.1rem] duration-300 transition-all" />
                                </ButtonLink>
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
                <div className="marquee w-full h-[6.92rem] bg-white/40">
                    {[0, 1].map(copy => (
                        <ul key={copy} aria-hidden={copy === 1}>
                            {marqueeTopics.map(topic => (
                                <li key={topic}>{topic}</li>
                            ))}
                        </ul>
                    ))}
                </div>
            </section>

            <section className="relative bg-brand-green">
                {/* pattern */}
                <div className="w-full h-[6rem]">
                    <img src={Pattern} className="w-full h-full" />
                </div>

                <div className="py-[7.5rem]">
                    <Container>
                        <div className="grid grid-cols-[70%_30%] items-end">
                            <div>
                                <h5 className="uppercase text-subtitle-xs font-medium leading-3xs text-brand-yellow tracking-xs">The Problem</h5>
                                <h2 className="font-grotesque text-heading font-bold text-white tracking-[-1.9px] leading-6xl">Building is hard. <br /> Access shouldn’t be.</h2>
                            </div>
                            <div>
                                <h4 className="text-white block text-left leading-2xl text-subtitle border-t-2 border-brand-yellow pt-[1.5rem]">Ambition can get you started. Building takes more.</h4>
                            </div>
                        </div>

                        <div className="mt-20">
                            <div className="grid grid-cols-3 gap-x-4">
                                { benefits.map((benefit, idx) => (
                                    <BenefitCard key={idx} benefit={benefit} />
                                ))}
                            </div>
                        </div>
                    </Container>
                </div>
            </section>

            <section className="relative py-section bg-gray-light">
                <Container>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="w-full h-[25.54rem] rounded-md overflow-hidden">
                            <img src={CommunityImage} alt='community' className="w-full h-full object-cover" />
                        </div>
                        <div className="px-8 flex flex-col justify-center">
                            <div className="space-y-4">
                                <p className="font-medium text-subtitle-xs leading-3xs tracking-xs uppercase">Your next chapter starts with people</p>
                                <h4 className="font-grotesque font-bold leading-4xl tracking-[-0.0975rem] text-title-lg">You don’t have to build alone.</h4>
                                <p className="w-[60%] text-subtitle-md leading-lg font-light">The right knowledge, people and opportunities can change how far you go.</p>
                            </div>

                            {/* header cta */}
                            <div className="mt-8 space-x-2">
                                <ButtonLink to='/' className="text-subtitle-md ">
                                    <span>Join next Cohort</span>
                                    <UserPlusBroken stroke-width="2" className="group-hover:scale-[1.04] transition-all duration-300" />
                                </ButtonLink>
                                <ButtonLink to='/' className="text-subtitle-md bg-transparent">
                                    <span>Join the community</span>
                                    <ArrowRightOutline width="1.2em" height="1.2em" className="group-hover:translate-x-[0.1rem] duration-300 transition-all" />
                                </ButtonLink>
                            </div>
                        </div>
                    </div>
                </Container>
            </section>
        </>
    )
}