import { usePermissions } from "@/features/admin/auth/hooks/usePermissions";
import { lazy, Suspense } from "react";
import { Link, Routes, Route, useLocation } from "react-router";
import Overview from "@/pages/admin/Overview/OverviewPage";
import Stories from "@/pages/admin/Stories/StoriesPage";
import Queue from "@/pages/admin/Inbox/InboxPage";
import Categories from "@/pages/admin/Categories/CategoriesPage";
import Comments from "@/pages/admin/Comments/CommentsPage";
import Profile from "@/pages/admin/Settings/SettingsPage";
const Editor = lazy(() => import("@/pages/admin/StoryEditor/StoryEditorPage"));

export function AdminRoutes() {
    const can = usePermissions();
    const denied = (
        <section className="card grid gap-4">
            <h1>Access restricted</h1>
            <p>Your role does not include this page.</p>
            <Link to="/admin">Back to Overview</Link>
        </section>
    );
    const location = useLocation();
    return (
        <Suspense fallback={<p>Loading editor…</p>}>
            <Routes>
                <Route index element={can("overview") ? <Overview /> : denied} />
                <Route path="stories" element={can("stories") ? <Stories /> : denied} />
                <Route
                    path="stories/:id"
                    element={can("stories") ? <Editor key={location.pathname} /> : denied}
                />
                {(["submissions", "nominations"] as const).map((kind) => (
                    <Route
                        key={kind}
                        path={kind + "/:id?"}
                        element={can(kind) ? <Queue key={kind} kind={kind} /> : denied}
                    />
                ))}
                <Route path="categories" element={can("categories") ? <Categories /> : denied} />
                <Route path="comments" element={can("comments") ? <Comments /> : denied} />
                <Route path="settings" element={can("settings") ? <Profile /> : denied} />
                <Route path="*" element={<Link to="/admin">Return to Overview</Link>} />
            </Routes>
        </Suspense>
    );
}
