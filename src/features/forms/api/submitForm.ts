import { api } from "@/lib/axios";
import type { FormSubmission } from "../types";
import { schemas } from "../schemas/submission";

export async function submitForm({ type, kind, data }: FormSubmission) {
    const photo = data.get("photo");
    if (photo instanceof File && !photo.name) data.delete("photo");
    const result = schemas[type].safeParse(Object.fromEntries(data));
    if (!result.success) throw new Error(result.error.issues[0].message);
    const endpoint = import.meta.env.VITE_BACKEND_FORM_SUBMISSION_URL;
    if (!endpoint) throw new Error("Submissions are unavailable right now. Please try again later.");
    const body = new FormData();
    body.set("form", kind);
    for (const [field, value] of Object.entries(result.data)) {
        if (value !== undefined) body.set(field, value);
    }
    try {
        const response = await api.post(endpoint, body);
        if (
            String(response.headers["content-type"]).includes("text/html") ||
            response.data?.success === false
        )
            throw new Error();
    } catch {
        throw new Error("We couldn’t send this. Please try again.");
    }
}
