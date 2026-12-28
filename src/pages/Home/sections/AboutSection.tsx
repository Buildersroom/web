import { SolarIcon } from "@/components/icons/SolarIcon";
import ArrowRightOutline from "@/components/icons/ArrowRightOutline";
import { Container } from "@/layouts/Container";
import CommunityImage from "@/assets/images/community.png";
import { ButtonLink } from "@/components/common/ButtonLink";
export function AboutSection() {
    return (
        <section id="about" className="relative py-section bg-gray-light">
            <Container>
                <div className="duo">
                    <div className="w-full h-[25.54rem] rounded-md overflow-hidden">
                        <img
                            src={CommunityImage}
                            alt="Builders meeting around a table"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="flex flex-col justify-center">
                        <div className="space-y-4">
                            <p className="font-medium text-subtitle-xs leading-3xs tracking-xs uppercase">
                                Your next chapter starts with people
                            </p>
                            <h4 className="font-grotesque font-bold leading-4xl tracking-[-0.0975rem] text-title-lg">
                                You don’t have to build alone.
                            </h4>
                            <p className="max-w-sm text-subtitle-md leading-lg font-light">
                                The right knowledge, people and opportunities can change how far you go.
                            </p>
                        </div>

                        {/* header cta */}
                        <div className="mt-8 actions">
                            <ButtonLink to="/events#join" className="text-subtitle-md ">
                                <span>Join next Cohort</span>
                                <SolarIcon
                                    name="user-plus"
                                    className="group-hover:scale-[1.04] transition-all duration-300"
                                />
                            </ButtonLink>
                            <ButtonLink to="/communities" className="text-subtitle-md bg-transparent">
                                <span>Join the community</span>
                                <ArrowRightOutline width="1.2em" height="1.2em" />
                            </ButtonLink>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
