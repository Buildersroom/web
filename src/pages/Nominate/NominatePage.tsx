import { SolarIcon } from "@/components/icons/SolarIcon";
import { Form } from "@/features/forms/components/Form";
import { Contact } from "@/features/forms/components/Contact";
import { Link } from "react-router";
export function NominatePage() {
    const title = "Nominate a builder";
    return (
        <div className="story-form">
            <section className="copy">
                <small>Nominate a builder</small>
                <h1>Know a builder whose story should be told?</h1>
                <p>
                    We’re always looking for the people building, creating and solving across Africa. Tell us
                    who they are and why their story matters.
                </p>
                <Link to="/submit-story">
                    Want to tell us your own story? <SolarIcon name="arrow-right" />
                </Link>
            </section>
            <div className="panel">
                <h2>{title}</h2>
                <Form type="nomination" kind={title} submit="Submit nomination">
                    <Contact />
                    <label className="wide">
                        Builder’s name *<input required name="builder" />
                    </label>
                    <label className="wide">
                        Company / project name
                        <input name="company" />
                    </label>
                    <label>
                        Country
                        <input name="country" />
                    </label>
                    <label>
                        Industry / sector
                        <input name="sector" />
                    </label>
                    <label className="wide">
                        Why do you think their story should be told? *
                        <textarea required name="story" rows={4} />
                    </label>
                    <label className="wide">
                        Links (website, LinkedIn, social media etc.)
                        <input name="links" />
                    </label>
                </Form>
            </div>
        </div>
    );
}
