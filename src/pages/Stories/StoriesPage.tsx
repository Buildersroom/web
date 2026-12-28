import { SolarIcon } from "@/components/icons/SolarIcon";
import { Link } from "react-router";
import { Section, Photo, Hero } from "@/components/common";
import { StoryGrid } from "./sections/StoryGrid";
export function StoriesPage() {
    return (
        <>
            <Hero
                image="stories"
                title={
                    <>
                        Africa is being
                        <br />
                        built every day.
                        <br />
                    </>
                }
                highlight="Its stories deserve to be told."
                description="Meet the people behind what Africa is becoming."
            />
            <Section tone="atlas">
                <div className="duo">
                    <Photo name="favour" />
                    <div className="copy">
                        <small>Featured story</small>
                        <h2>She started with a problem no one around her was solving.</h2>
                        <p>
                            Inside Favour Tom’s journey building Releaf and what it took to turn an overlooked
                            problem into something people use.
                        </p>
                        <Link className="pill dark" to="#latest">
                            Latest stories <SolarIcon name="arrow-down" />
                        </Link>
                    </div>
                </div>
            </Section>
            <StoryGrid full />
            <Section tone="atlas">
                <div className="quote">
                    <Photo name="ada" />
                    <div>
                        <h3>
                            “Starting again is not going backwards. You begin with everything you now know.”
                        </h3>
                        <p>
                            Ada Mensah
                            <br />
                            Mensah & Co. · Ghana
                        </p>
                    </div>
                </div>
            </Section>
            <Section tone="mint">
                <div className="duo">
                    <div className="copy">
                        <small>Nominate a builder</small>
                        <h2>Know a builder whose story should be told?</h2>
                        <p>
                            We’re always looking for the people building, creating and solving across Africa.
                        </p>
                        <div className="actions">
                            <Link className="pill" to="/nominate">
                                Nominate a builder <SolarIcon name="arrow-right" />
                            </Link>
                            <Link to="/submit-story">
                                Write your own story <SolarIcon name="arrow-right" />
                            </Link>
                        </div>
                    </div>
                    <Photo name="campus-team" />
                </div>
            </Section>
        </>
    );
}
