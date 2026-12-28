import { Form } from "./Form";
export function Newsletter() {
    return (
        <Form type="newsletter" kind="newsletter" submit="Subscribe">
            <input
                aria-label="Your email address"
                type="email"
                required
                placeholder="name@company.com"
                autoComplete="email"
                name="email"
            />
        </Form>
    );
}
