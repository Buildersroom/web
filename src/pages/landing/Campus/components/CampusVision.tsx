import { Section } from "@/components/common";
import { visionLayers } from "../data/visionLayers";

export function CampusVision() {
    return (
        <Section id="vision">
            <div className="vision">
                <div>
                    <p>The vision.</p>
                    <h3>
                        <strong>54</strong> Countries
                    </h3>
                    <p>Starting with one campus. Growing into&nbsp;a&nbsp;continent.</p>
                </div>
                <svg aria-hidden="true" viewBox="0 0 429 369" preserveAspectRatio="none">
                    {visionLayers.map(([source, x, y, width, height]) => (
                        <image
                            key={source + x + ":" + y}
                            href={source}
                            x={x}
                            y={y}
                            width={width}
                            height={height}
                            preserveAspectRatio="none"
                        />
                    ))}
                </svg>
            </div>
        </Section>
    );
}
