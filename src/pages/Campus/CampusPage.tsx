import { SolarIcon } from "@/components/icons/SolarIcon";
import { Link, useSearchParams } from "react-router";
import { Section, Photo, Hero, FAQ } from "@/components/common";
import { RequestForm } from "@/features/forms";
import { activities } from "./data/activities";
export function CampusPage() {
    const [query] = useSearchParams();
    const action = query.get("action");
    return (
        <>
            <Hero
                image="campus"
                title="Africa’s next generation of builders"
                highlight="is already here."
                description="TBR Campus brings students and emerging builders closer to the knowledge, people, experiences and opportunities that can shape what they build and who they become."
            >
                <div className="actions">
                    <Link className="pill" to="?action=join#request">
                        Join TBR Campus <SolarIcon name="arrow-right" />
                    </Link>
                    <Link className="pill outline-btn" to="#tour">
                        Bring TBR to your campus <SolarIcon name="arrow-right-up" />
                    </Link>
                </div>
            </Hero>
            <Section tone="atlas">
                <div className="copy">
                    <small>Ambition has a starting point</small>
                    <h2>The future doesn’t start after school.</h2>
                    <strong>TBR Campus brings that access closer.</strong>
                    <p>
                        Across African campuses, young people are already discovering ideas, skills and
                        possibilities that could shape what they build next. What often makes the difference
                        is early exposure to the right knowledge, people and opportunities.
                    </p>
                </div>
            </Section>
            <Section tone="sand">
                <div className="duo">
                    <div className="copy">
                        <small>What happens on campus</small>
                        <h2>
                            We take the Room
                            <br />
                            to campus.
                        </h2>
                        <p>
                            TBR Campus creates practical experiences that connect emerging builders to
                            knowledge, people and opportunities.
                        </p>
                    </div>
                    <Photo name="campus-team" />
                </div>
                <div className="features campus-grid">
                    {activities.map(([icon, title, body]) => (
                        <article key={title}>
                            <b>
                                <SolarIcon name={icon} />
                            </b>
                            <h3>{title}</h3>
                            <p>{body}</p>
                        </article>
                    ))}
                </div>
            </Section>
            <Section tone="atlas" id="tour">
                <div className="split">
                    <h2>Where should the Room go next?</h2>
                    <p>
                        We’re taking TBR Campus to schools and universities across Africa. Help us decide
                        where we go.
                    </p>
                </div>
                <div className="choice">
                    <Link to="?action=nominate#request">
                        <small>Nominate your school</small>
                        <h3>Put your campus on our radar.</h3>
                        <span className="pill dark">
                            Nominate <SolarIcon name="arrow-right" />
                        </span>
                    </Link>
                    <Link to="?action=apply#request">
                        <small>Become a campus representative</small>
                        <h3>Help bring the Room to your campus.</h3>
                        <span className="pill">
                            Apply <SolarIcon name="arrow-right" />
                        </span>
                    </Link>
                </div>
            </Section>
            {action && (
                <Section id="request">
                    <RequestForm
                        kind={
                            action === "nominate"
                                ? "Nominate your school"
                                : action === "apply"
                                  ? "Become a campus representative"
                                  : "Join TBR Campus"
                        }
                    />
                </Section>
            )}
            <Section id="vision">
                <div className="vision">
                    <p>The vision.</p>
                    <strong>54</strong>
                    <h3>Countries</h3>
                    <p>Starting with one campus. Growing into a continent.</p>
                </div>
            </Section>
            <FAQ page="campus" />
        </>
    );
}
