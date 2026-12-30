import { roleNames } from "../auth/permissions";
import { usePermissions } from "@/features/admin/auth/hooks/usePermissions";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import { Search, Bell } from "lucide-react";
import { useAdmin } from "../store";

export default function Header() {
    const can = usePermissions();
    const { data, update } = useAdmin();
    const [q, setQ] = useState("");
    const [panel, setPanel] = useState("");
    const [term, setTerm] = useState("");
    const location = useLocation();
    const root = useRef<HTMLDivElement>(null);
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location]);
    useEffect(() => {
        const id = setTimeout(() => setTerm(q.trim().toLowerCase()), 250);
        return () => clearTimeout(id);
    }, [q]);
    useEffect(() => {
        function outside(e: PointerEvent) {
            if (!root.current?.contains(e.target as Node)) setPanel("");
        }
        document.addEventListener("pointerdown", outside);
        return () => document.removeEventListener("pointerdown", outside);
    }, []);
    const alerts = data.notifications.filter((n) => can(n.permission));
    const hits = [
        ...(can("stories") ? data.stories : []).map((s) => [
            "Stories",
            s.id,
            s.title,
            s.founder,
            s.company,
            s.category,
            s.excerpt,
        ]),
        ...(can("submissions") ? data.submissions : []).map((s) => [
            "Submissions",
            s.id,
            s.name,
            s.company,
            s.summary,
        ]),
        ...(can("nominations") ? data.nominations : []).map((s) => [
            "Nominations",
            s.id,
            s.name,
            s.company,
            s.summary,
            s.by,
        ]),
        ...(can("comments") ? data.comments : []).map((s) => ["Comments", "", s.author, s.post, s.text]),
    ].filter((item) => item.slice(2).join(" ").toLowerCase().includes(term));
    return (
        <div
            className="top relative flex min-w-0 flex-1 items-center gap-3"
            ref={root}
            onKeyDown={(e) => {
                if (e.key === "Escape") setPanel("");
            }}
        >
            <label className="search">
                <Search />
                <input
                    type="search"
                    placeholder="Search stories, people or keywords"
                    value={q}
                    onChange={(e) => {
                        setQ(e.target.value);
                        setPanel("search");
                    }}
                    onFocus={() => setPanel("search")}
                />
            </label>
            {panel === "search" && term && (
                <div className="pop card">
                    {!hits.length && "No matches"}
                    {hits.map(([group, id, label], i) => (
                        <Link key={i} to={"/admin/" + group!.toLowerCase() + "/" + id}>
                            <span>{group}</span> {label}
                        </Link>
                    ))}
                </div>
            )}
            <button
                className={"bell " + (alerts.some((n) => !n.read) ? "unread" : "")}
                aria-label="Notifications"
                onClick={() => setPanel(panel === "alerts" ? "" : "alerts")}
            >
                <Bell />
            </button>
            {panel === "alerts" && (
                <div className="pop right card">
                    <h2>Notifications</h2>
                    {!alerts.length && <p>No notifications</p>}
                    {alerts.map((n) => (
                        <Link
                            key={n.to}
                            to={n.to}
                            onClick={() =>
                                update({
                                    notifications: data.notifications.map((x) =>
                                        x === n ? { ...x, read: true } : x,
                                    ),
                                })
                            }
                        >
                            {!n.read && "● "}
                            {n.text}
                        </Link>
                    ))}
                </div>
            )}
            <Link to="/admin/settings" className="profile">
                <i>{data.profile.name[0]}</i>
                <div>
                    <strong>{data.profile.name}</strong>
                    <br />
                    {roleNames[data.profile.role]}
                </div>
            </Link>
        </div>
    );
}
