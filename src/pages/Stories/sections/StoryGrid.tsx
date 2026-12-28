import { MotionCard } from "@/components/common/MotionCard";
import type { PreviewSectionProps } from "@/types/sections";
import { SolarIcon } from "@/components/icons/SolarIcon";
import { useState } from "react";
import { Link } from "react-router";
import { Section, Photo } from "@/components/common";
import { stories } from "../data/stories";
export function StoryGrid({ full = false }: PreviewSectionProps) {
    const [filter, setFilter] = useState("");
    return (
        <>
            <Section id="latest">
                {full ? (
                    <small>Latest stories {filter && " / " + filter}</small>
                ) : (
                    <div className="split">
                        <div>
                            <small>TBR Stories</small>
                            <h2>Stories from the people building Africa.</h2>
                        </div>
                        <Link className="pill outline-btn" to="/stories">
                            Explore TBR Stories <SolarIcon name="arrow-right" />
                        </Link>
                    </div>
                )}
                <div className="story-grid">
                    {stories
                        .filter(([, category]) => !filter || category === filter)
                        .map(([photo, category, title, name]) => (
                            <MotionCard key={photo}>
                                <Photo name={photo} />
                                <small>{category}</small>
                                <h3>{title}</h3>
                                <p>{name}</p>
                            </MotionCard>
                        ))}
                </div>
            </Section>
            {full && (
                <Section tone="sand">
                    <small>Explore</small>
                    <div className="filters">
                        {stories.map(([photo, tag]) => (
                            <MotionCard
                                key={tag}
                                to="#latest"
                                aria-current={filter === tag}
                                style={{
                                    backgroundImage:
                                        "linear-gradient(#0002,#000a),url(/images/" + photo + ".png)",
                                }}
                                onClick={() => setFilter(filter === tag ? "" : tag)}
                            >
                                {tag} <SolarIcon name="arrow-right-up" />
                            </MotionCard>
                        ))}
                    </div>
                    {filter && (
                        <Link className="text-link" to="#latest" onClick={() => setFilter("")}>
                            Show all stories
                        </Link>
                    )}
                </Section>
            )}
        </>
    );
}
