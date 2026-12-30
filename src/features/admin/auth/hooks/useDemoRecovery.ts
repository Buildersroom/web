import { useState } from "react";
import { user } from "../data/users";

// In-memory UI simulation. Reloading discards the demo credential and reset link.
export function useDemoRecovery() {
    const [request, setRequest] = useState<{ token: string; expires: number } | null>(null);
    const [password, setPassword] = useState<string | null>(null);

    function issue(email: string) {
        if (email !== user.email) return null;
        const token = crypto.randomUUID();
        setRequest({ token, expires: Date.now() + 15 * 60 * 1000 });
        return token;
    }
    function valid(token: string | null) {
        return request !== null && request.token === token && Date.now() < request.expires;
    }
    function reset(token: string | null, value: string) {
        if (!valid(token)) return false;
        setRequest(null);
        setPassword(value);
        return true;
    }
    function signIn(value: string) {
        if (password !== null && password !== value) return false;
        setRequest(null);
        sessionStorage.removeItem("tbr-out");
        return true;
    }
    return { issue, valid, reset, signIn, requiresPassword: password !== null };
}
export type DemoRecovery = ReturnType<typeof useDemoRecovery>;
