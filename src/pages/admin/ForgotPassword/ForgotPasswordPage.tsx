import { useState } from "react";
import { Link } from "react-router";
import AuthCard from "@/features/admin/auth/components/AuthCard";
import { user } from "@/features/admin/auth/data/users";
import { emailSchema } from "@/features/admin/auth/schemas/recovery";
import type { DemoRecovery } from "@/features/admin/auth/hooks/useDemoRecovery";

export default function ForgotPasswordPage({ recovery }: { recovery: DemoRecovery }) {
    const [email, setEmail] = useState(user.email);
    const [token, setToken] = useState<string | null>(null);
    const [error, setError] = useState("");
    return (
        <AuthCard title={token ? "Reset link ready" : "Forgot password?"}>
            {token ? (
                <>
                    <p role="status">
                        This demo simulates email delivery to {user.email}. Open the link here within 15
                        minutes.
                    </p>
                    <Link className="primary" to={"/admin/reset-password?token=" + token}>
                        Open reset link
                    </Link>
                    <button onClick={() => setToken(recovery.issue(user.email))}>Generate a new link</button>
                </>
            ) : (
                <>
                    <p>Use the demo account {user.email}. No email will be sent.</p>
                    <form
                        className="editorFields grid gap-5"
                        noValidate
                        onSubmit={(event) => {
                            event.preventDefault();
                            const result = emailSchema.safeParse(email);
                            if (!result.success) return setError(result.error.issues[0].message);
                            const next = recovery.issue(result.data);
                            if (!next) return setError("Use the demo email shown above.");
                            setToken(next);
                        }}
                    >
                        <label>
                            Email address
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    setError("");
                                }}
                            />
                        </label>
                        {error && (
                            <p role="alert" className="danger">
                                {error}
                            </p>
                        )}
                        <button className="primary">Create reset link</button>
                    </form>
                </>
            )}
            <Link className="text-center font-semibold" to="/admin/login">
                Back to sign in
            </Link>
        </AuthCard>
    );
}
