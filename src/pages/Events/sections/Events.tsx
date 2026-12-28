import { MotionCard } from "@/components/common/MotionCard";
import type { PreviewSectionProps } from "@/types/sections";
import { SolarIcon } from "@/components/icons/SolarIcon";
import { Link, useSearchParams } from "react-router";
import { RequestForm } from "@/features/forms";
import { Section, Photo } from "@/components/common";
import { events } from "../data/events";
export function Events({ full = false }: PreviewSectionProps) {
    const [query] = useSearchParams();
    const interest = events[Number(query.get("session") ?? -1)]?.[1] ?? "Join the next cohort";
    return (
        <>
            <Section tone="butter" id="cohorts">
                <div className="copy">
                    <small>From the Room</small>
                    {full ? (
                        <h1>Cohorts & Events</h1>
                    ) : (
                        <h2>
                            Ready to build?
                            <br />
                            Join the next cohort.
                        </h2>
                    )}
                    <p>
                        Learn alongside other builders through practical sessions, founder conversations and
                        workshops.
                    </p>
                    <Link className="pill dark" to={full ? "/events#join" : "/events"}>
                        {full ? "Join the next cohort" : "See all events"} <SolarIcon name="arrow-right" />
                    </Link>
                </div>
                <div className="tiles">
                    {events.map(([image, title, body], i) => (
                        <MotionCard key={title}>
                            <Photo name={image} />
                            <div>
                                <small>{i === 2 ? "Past edition" : "Upcoming · Date TBA"}</small>
                                <h3>{title}</h3>
                                <p>{body}</p>
                                <Link
                                    className="text-link"
                                    to={i === 2 ? "/stories" : "/events?session=" + i + "#join"}
                                >
                                    {i === 2 ? "Explore stories" : "Register interest"}{" "}
                                    <SolarIcon name="arrow-right" />
                                </Link>
                            </div>
                        </MotionCard>
                    ))}
                </div>
            </Section>
            {full && (
                <Section id="join">
                    <RequestForm kind={interest} />
                </Section>
            )}
        </>
    );
}
