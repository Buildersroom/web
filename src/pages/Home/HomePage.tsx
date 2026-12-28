import { MotionCard } from "@/components/common/MotionCard";
import { SolarIcon } from "@/components/icons/SolarIcon";
import { Newsletter } from "@/features/forms";
import { Section, FAQ, Photo } from "@/components/common";
import { Events } from "../Events/sections/Events";
import { StoryGrid } from "../Stories/sections/StoryGrid";
import { HeroSection } from "./sections/HeroSection";
import { BenefitsSection } from "./sections/BenefitsSection";
import { AboutSection } from "./sections/AboutSection";
export function HomePage() {
    return (
        <>
            <HeroSection />
            <BenefitsSection />
            <AboutSection />
            <Section>
                <small>Find your way in</small>
                <h2>
                    One ecosystem.
                    <br />
                    Choose what matters to you.
                </h2>
                <div className="directory">
                    {[
                        [
                            "community",
                            "Community",
                            "Connect, learn and access opportunities.",
                            "/communities",
                        ],
                        ["stage", "TBR Stories", "Discover the people and ideas shaping Africa.", "/stories"],
                        [
                            "consulting",
                            "TBR Consulting",
                            "Get expert help for what you’re building.",
                            "/partner",
                        ],
                        ["campus-team", "TBR Campus", "Start building your future early.", "/campus"],
                    ].map(([image, title, body, to]) => (
                        <MotionCard key={title} to={to}>
                            <Photo name={image} />
                            <h3>{title}</h3>
                            <p>{body}</p>
                            <span>
                                <SolarIcon name="arrow-right" />
                            </span>
                        </MotionCard>
                    ))}
                </div>
            </Section>
            <Events />
            <Section>
                <small>Built with founders. Shaped by their experiences.</small>
                <div className="quote">
                    <Photo name="favour" />
                    <h3>
                        “The Builders Room gave us the clarity, connections and confidence to build something
                        that actually lasts.”
                    </h3>
                </div>
            </Section>
            <StoryGrid />
            <Section>
                <div className="news mint duo">
                    <div>
                        <small>Stay in the room</small>
                        <h3>Get programmes, opportunities and stories from across the Room.</h3>
                    </div>
                    <Newsletter />
                </div>
            </Section>
            <FAQ />
        </>
    );
}
