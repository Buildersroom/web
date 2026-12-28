import { MotionCard } from "@/components/common/MotionCard";
import { SolarIcon } from "@/components/icons/SolarIcon";
import { Link, useSearchParams } from "react-router";
import { Section, Hero } from "@/components/common";
import { RequestForm } from "@/features/forms";
import { partnerships } from "./data/partnerships";
export function PartnerPage() {
    const [query] = useSearchParams();
    const cta = (
        <Link className="pill" to="?type=general#request">
            Fill partnership form <SolarIcon name="arrow-right" />
        </Link>
    );
    return (
        <>
            <Hero
                image="partner"
                title="What could we make"
                highlight="possible together?"
                description="Across Africa, founders are building, emerging builders are discovering what they could become, and ideas are waiting for the right opportunity to move forward."
            >
                {cta}
            </Hero>
            <Section tone="atlas">
                <div className="split">
                    <div>
                        <small>A role in the room</small>
                        <h2>There’s more than one way to build with us.</h2>
                    </div>
                    <p>
                        Sometimes, what changes everything is access to the right people, knowledge,
                        opportunities and platforms.
                        <br />
                        <br />
                        The Builders Room is creating more of those points of access. And the right partners
                        can help us take them further.
                    </p>
                </div>
            </Section>
            <Section tone="sand">
                <div className="features">
                    {partnerships.map(([icon, title, body], i) => (
                        <MotionCard key={title} to={"?type=" + i + "#request"}>
                            <b>
                                <SolarIcon name={icon} />
                            </b>
                            <h3>{title}</h3>
                            <p>{body}</p>
                            <span>
                                <SolarIcon name="arrow-right-up" />
                            </span>
                        </MotionCard>
                    ))}
                </div>
            </Section>
            {query.has("type") ? (
                <Section id="request">
                    <RequestForm kind={partnerships[Number(query.get("type"))]?.[1] ?? "Partner with us"} />
                </Section>
            ) : (
                <Section>
                    <div className="talk copy">
                        <h2>
                            Have something in mind?
                            <br />
                            <span>Let’s talk.</span>
                        </h2>
                        <p>
                            You don’t need a perfectly developed proposal. Tell us about your organisation and
                            what you’d like to make possible.
                        </p>
                        {cta}
                    </div>
                </Section>
            )}
        </>
    );
}
