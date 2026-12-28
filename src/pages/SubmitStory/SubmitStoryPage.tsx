import { SolarIcon } from "@/components/icons/SolarIcon";
import { Form } from "@/features/forms/components/Form";
import { Contact } from "@/features/forms/components/Contact";

export function SubmitStoryPage() {
    const title = "Submit your story";
    return (
        <div className="story-form">
            <section className="copy">
                <h1>Building something worth knowing about?</h1>
                <p>
                    Tell us your story. TBR Stories is a home for people building, creating and solving across
                    Africa. Start with the idea you’d like to share. No polished pitch needed.
                </p>
                <p className="text-brand-green">
                    <SolarIcon name="arrow-right-up" /> Share your journey
                    <br />
                    <SolarIcon name="arrow-right-up" /> Inspire other builders
                    <br />
                    <SolarIcon name="arrow-right-up" /> Be part of a bigger African story
                </p>
            </section>
            <div className="panel">
                <h2>{title}</h2>
                <p>
                    This is not a guarantee of publication, but an opportunity for us to learn more about you.
                </p>
                <Form type="story" kind={title} submit={title}>
                    <Contact />
                    <label>
                        Country
                        <input name="country" />
                    </label>
                    <label>
                        Your role
                        <input name="role" />
                    </label>
                    <label className="wide">
                        Company / project name
                        <input name="company" />
                    </label>
                    <label className="wide">
                        Website or social link (optional)
                        <input name="website" type="url" />
                    </label>
                    <label className="wide">
                        What are you building? *<textarea name="project" required />
                    </label>
                    <label className="wide">
                        Tell us about your journey
                        <textarea name="journey" />
                    </label>
                    <label className="wide">
                        Why do you think your story should be told? *
                        <textarea required name="story" rows={4} />
                    </label>
                    <label className="wide">
                        Upload a profile image (optional)
                        <input type="file" accept="image/png,image/jpeg" name="photo" />
                        JPG or PNG, max 5 MB
                    </label>
                </Form>
            </div>
        </div>
    );
}
