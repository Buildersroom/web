import ForgotPasswordPage from "@/pages/admin/ForgotPassword/ForgotPasswordPage";
import ResetPasswordPage from "@/pages/admin/ResetPassword/ResetPasswordPage";
import { useDemoRecovery } from "@/features/admin/auth/hooks/useDemoRecovery";
import LoginPage from "@/pages/admin/Login/LoginPage";
import { useEffect, useReducer, useState } from "react";
import { useLocation } from "react-router";
import { Context, initial, reducer } from "@/features/admin/store";
import { Modal } from "@/features/admin/components/Shared";
import "@/styles/admin.css";
import { Menu } from "lucide-react";
import Sidebar from "@/features/admin/shell/Sidebar";
import { AdminRoutes } from "@/app/routes/admin";
import Header from "@/features/admin/shell/Header";

export function AdminLayout() {
    const [data, update] = useReducer(reducer, initial);
    const [drawer, open] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const old = document.title;
        document.title = "Stories dashboard | TBR";
        return () => {
            document.title = old;
        };
    }, []);
    const recovery = useDemoRecovery();
    const path = location.pathname.replace(/\/$/, "");
    const authPage =
        path === "/admin/forgot-password"
            ? ForgotPasswordPage
            : path === "/admin/reset-password"
              ? ResetPasswordPage
              : path === "/admin/login"
                ? LoginPage
                : null;
    const AuthPage = authPage ?? (sessionStorage.getItem("tbr-out") === "yes" ? LoginPage : null);
    useEffect(() => {
        if (authPage) {
            sessionStorage.setItem("tbr-out", "yes");
            update(initial);
        }
    }, [authPage]);
    return (
        <Context.Provider value={{ data, update }}>
            <div className="admin min-h-dvh">
                {AuthPage ? (
                    <AuthPage key={location.key} recovery={recovery} />
                ) : (
                    <>
                        <aside className="fixed inset-y-0 left-0 w-[248px]">
                            <Sidebar close={() => open(false)} />
                        </aside>
                        {drawer && (
                            <Modal title="Menu" close={() => open(false)}>
                                <Sidebar close={() => open(false)} />
                            </Modal>
                        )}
                        <main className="ml-[248px] max-w-[1580px] px-10 pt-4 pb-16">
                            <header className="mb-[52px] flex items-center gap-3">
                                <button className="mobile menu" aria-label="Menu" onClick={() => open(true)}>
                                    <Menu />
                                </button>
                                <Header key={location.key} />
                            </header>
                            <AdminRoutes />
                        </main>
                    </>
                )}
            </div>
        </Context.Provider>
    );
}

export { AdminLayout as Component };
