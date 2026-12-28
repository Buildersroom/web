import { Link } from "react-router";
import { Newsletter } from "@/features/forms";

const year = new Date().getFullYear();
const groups = {
    Explore: [
        ["Community", "/communities"],
        ["TBR Stories", "/stories"],
        ["TBR Campus", "/campus"],
    ],
    About: [
        ["The Builders Room", "/#about"],
        ["Our vision", "/campus#vision"],
    ],
    Resources: [
        ["Opportunities", "/communities#opportunities"],
        ["Programmes & Events", "/events"],
        ["FAQs", "/#faq"],
    ],
    "Get involved": [
        ["Join the Community", "/communities#join"],
        ["Join a Cohort", "/events#join"],
        ["Partner with us", "/partner"],
    ],
    Stories: [
        ["Nominate a builder", "/nominate"],
        ["Submit your story", "/submit-story"],
    ],
};

export function Footer() {
    return (
        <footer>
            <div className="wrap">
                <div className="footer-links">
                    <div>
                        <Link className="logo" to="/">
                            TBR.
                        </Link>
                        <small>Builders Room</small>
                        <p>For the people building Africa’s next chapter.</p>
                    </div>
                    {Object.entries(groups).map(([group, links]) => (
                        <div key={group}>
                            <small>{group}</small>
                            {links.map(([text, to]) => (
                                <Link key={text} to={to}>
                                    {text}
                                </Link>
                            ))}
                        </div>
                    ))}
                </div>
                <div className="footer-news">
                    <div>
                        <strong>Stay in the room</strong>
                        <p>Get programmes, opportunities and stories from across the Room.</p>
                    </div>
                    <Newsletter />
                </div>
                <p>
                    © {year} The Builders Room. <b className="text-brand-yellow">Built for Africa.</b>
                </p>
            </div>
        </footer>
    );
}
