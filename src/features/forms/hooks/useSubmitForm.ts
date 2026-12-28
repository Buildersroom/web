import { useMutation } from "@tanstack/react-query";
import type { FormSubmission } from "../types";

export function useSubmitForm() {
    return useMutation({
        mutationFn: async (submission: FormSubmission) => {
            const { submitForm } = await import("../api/submitForm");
            return submitForm(submission);
        },
    });
}
