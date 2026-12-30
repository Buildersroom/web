import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import AuthCard from "@/features/admin/auth/components/AuthCard";
import { user } from "@/features/admin/auth/data/users";
import type { DemoRecovery } from "@/features/admin/auth/hooks/useDemoRecovery";

export default function LoginPage({ recovery }: { recovery: DemoRecovery }) {
    const location = useLocation();
    const go = useNavigate();
    const [error, setError] = useState(false);
    return (
        <AuthCard title="Sign in">
            <p>{user.email} · Demo account</p>
            <form
                className="editorFields grid gap-5"
                onSubmit={(e) => {
                    e.preventDefault();
                    const form = new FormData(e.currentTarget);
                    if (!recovery.signIn(String(form.get("password") ?? ""))) return setError(true);
                    go(
                        location.pathname.replace(/\/$/, "") === "/admin/login"
                            ? "/admin"
                            : location.pathname + location.search,
                        { replace: true },
                    );
                }}
            >
                {recovery.requiresPassword && (
                    <label>
                        Demo password
                        <input required type="password" name="password" autoComplete="off" />
                    </label>
                )}
                {error && (
                    <p className="danger" role="alert">
                        Incorrect demo password. Try again.
                    </p>
                )}
                <button className="primary">
                    {recovery.requiresPassword ? "Sign in" : "Continue as " + user.name}
                </button>
            </form>
            <Link
                className="text-center font-semibold underline underline-offset-4"
                to="/admin/forgot-password"
            >
                Forgot password?
            </Link>
        </AuthCard>
    );
}
