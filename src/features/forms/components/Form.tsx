import { SolarIcon } from "@/components/icons/SolarIcon";
import type { FormEvent } from "react";
import type { FormProps } from "../types";
import { useSubmitForm } from "../hooks/useSubmitForm";

export function Form({ type, kind, children, submit }: FormProps) {
    const submission = useSubmitForm();
    function send(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (submission.isPending) return;
        const form = e.currentTarget;
        submission.mutate({ kind, type, data: new FormData(form) }, { onSuccess: () => form.reset() });
    }
    return (
        <form
            onSubmit={send}
            onInput={() => {
                if (!submission.isPending) submission.reset();
            }}
            aria-busy={submission.isPending}
            className={type === "newsletter" ? "subscribe" : "fields"}
        >
            {children}
            <button className="pill dark" type="submit" disabled={submission.isPending}>
                {submission.isPending ? (
                    "Sending…"
                ) : (
                    <>
                        {submit} <SolarIcon name="arrow-right" />
                    </>
                )}
            </button>
            {submission.error && <p role="alert">{submission.error.message}</p>}
            {submission.isSuccess && <p role="status">Thank you. Your submission was received.</p>}
        </form>
    );
}
