import type { ReactNode } from "react";
import type { FormType } from "../schemas/submission";

interface FormIdentity {
    type: FormType;
    kind: string;
}

export interface FormProps extends FormIdentity {
    children: ReactNode;
    submit: string;
}

export interface FormSubmission extends FormIdentity {
    data: FormData;
}

export interface RequestFormProps {
    kind: string;
}
