import { SolarIcon } from "@/components/icons/SolarIcon";
import { Section } from "@/components/common";
import { Link } from "react-router";
export function NotFoundPage() {
    return (
        <Section>
            <h1>Page not found</h1>
            <Link className="pill" to="/">
                Back home <SolarIcon name="arrow-right" />
            </Link>
        </Section>
    );
}
