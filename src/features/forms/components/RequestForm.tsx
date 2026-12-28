import type { RequestFormProps } from "../types";
import { Form } from "./Form";
import { Contact } from "./Contact";
export function RequestForm({ kind }: RequestFormProps) {
    return (
        <div className="panel">
            <h2>{kind}</h2>
            <Form type="request" key={kind} kind={kind} submit="Send request">
                <Contact />
                <label className="wide">
                    Tell us about your plans or questions
                    <textarea name="message" rows={4} />
                </label>
            </Form>
        </div>
    );
}
