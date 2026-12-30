import { MotionCard } from "@/components/common/MotionCard";
import { SolarIcon } from "@/components/icons/SolarIcon";
import { Link } from "react-router";
import { Section, Photo, Hero, FAQ } from "@/components/common";
import { opportunities } from "./data/opportunities";
import { CommunityForm } from "./components/CommunityForm";
export function CommunityPage() {
    return (
        <>
            <Hero
                image="community"
                title="Some rooms change what you know. Others change who you know."
                highlight="This one does both."
                description="Sometimes, one conversation is all it takes to see your business differently. Imagine being in a room full of them."
            >
                <Link className="pill" to="#join">
                    Get in the room <SolarIcon name="arrow-right" />
                </Link>
            </Hero>
            <Section tone="atlas">
                <div className="people">
                    <div className="faces">
                        {["ibrahim", "favour", "ada", "nandi"].map((name) => (
                            <Photo key={name} name={name} />
                        ))}
                    </div>
                    <h2>You should know the people in this room.</h2>
                    <p>
                        Founders at different stages. Different industries. Different African markets. One
                        room.
                    </p>
                    <small>Nigeria · Kenya · Rwanda · Uganda</small>
                </div>
            </Section>
            <Section tone="sand">
                <h2>
                    You don’t just join.
                    <br />
                    You get involved.
                </h2>
                <div className="tiles">
                    {["Founder Roundtable", "Founder Clinic", "Town Hall & AMA"].map((title, i) => (
                        <MotionCard key={title}>
                            <Photo name={["meeting", "clinic", "townhall"][i]} />
                            <div>
                                <h3>{title}</h3>
                                <p>Date TBA</p>
                                <Link className="pill" to={"?event=" + i + "#join"}>
                                    Register now <SolarIcon name="arrow-right" />
                                </Link>
                            </div>
                        </MotionCard>
                    ))}
                </div>
            </Section>
            <Section>
                <div className="duo">
                    <Photo name="consulting" />
                    <div className="copy">
                        <small>Learn in the room</small>
                        <h2>Learn what your business needs now.</h2>
                        <p>
                            Practical cohorts built around the real questions, decisions and challenges you’re
                            facing at your stage of building.
                        </p>
                        <Link className="pill dark" to="/events#join">
                            Get notified <SolarIcon name="arrow-right" />
                        </Link>
                    </div>
                </div>
            </Section>
            <Section id="opportunities" tone="atlas">
                <div className="split">
                    <h2>Sometimes, access is the opportunity.</h2>
                    <p>
                        Discover relevant opportunities, resources and ecosystem connections that could matter
                        to what you’re building.
                    </p>
                </div>
                <div className="tiles">
                    {opportunities.map(([image, title, body]) => (
                        <MotionCard key={title}>
                            <Photo name={image} />
                            <div>
                                <h3>{title}</h3>
                                <p>{body}</p>
                                <Link className="pill dark" to="#join">
                                    Get in the room <SolarIcon name="arrow-right" />
                                </Link>
                            </div>
                        </MotionCard>
                    ))}
                </div>
            </Section>
            <Section tone="forest" id="join">
                <div className="duo">
                    <div>
                        <small>Your way into the room</small>
                        <h2>Getting in is simple.</h2>
                        <ol>
                            {[
                                "Complete a short application.",
                                "Tell us what you’re building.",
                                "Get connected.",
                                "Get involved.",
                            ].map((step) => (
                                <li key={step}>{step}</li>
                            ))}
                        </ol>
                    </div>
                    <CommunityForm />
                </div>
            </Section>
            <FAQ page="community" />
        </>
    );
}
