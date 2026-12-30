import { useState } from "react";
import { Link, useSearchParams } from "react-router";
import AuthCard from "@/features/admin/auth/components/AuthCard";
import type { DemoRecovery } from "@/features/admin/auth/hooks/useDemoRecovery";
import { resetSchema } from "@/features/admin/auth/schemas/recovery";

export default function ResetPasswordPage({ recovery }: { recovery: DemoRecovery }) {
    const [params] = useSearchParams();
    const token = params.get("token");
    const [done, setDone] = useState(false);
    const [error, setError] = useState("");
    const [valid, setValid] = useState(() => recovery.valid(token));
    if (done)
        return (
            <AuthCard title="Password reset">
                <p>Your demo password is ready. Sign in with it before refreshing this page.</p>
                <Link className="primary" replace to="/admin/login">
                    Back to sign in
                </Link>
            </AuthCard>
        );
    if (!valid)
        return (
            <AuthCard title="Link unavailable">
                <p>This demo link is invalid, expired or already used.</p>
                <Link className="primary" to="/admin/forgot-password">
                    Request another link
                </Link>
            </AuthCard>
        );
    return (
        <AuthCard title="Reset password">
            <p>Use a made-up password of at least 12 characters. This demo resets when you reload.</p>
            <form
                className="editorFields grid gap-5"
                onSubmit={(e) => {
                    e.preventDefault();
                    const result = resetSchema.safeParse(Object.fromEntries(new FormData(e.currentTarget)));
                    if (!result.success) return setError(result.error.issues[0].message);
                    if (!recovery.reset(token, result.data.password)) return setValid(false);
                    setDone(true);
                }}
            >
                <label>
                    New password
                    <input name="password" autoComplete="off" required type="password" />
                </label>
                <label>
                    Confirm password
                    <input name="confirmation" autoComplete="off" required type="password" />
                </label>
                {error && (
                    <p className="danger" role="alert">
                        {error}
                    </p>
                )}
                <button className="primary">Reset password</button>
            </form>
            <Link className="text-center font-semibold" to="/admin/login">
                Back to sign in
            </Link>
        </AuthCard>
    );
}
