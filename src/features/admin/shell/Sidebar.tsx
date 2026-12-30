import { usePermissions } from "@/features/admin/auth/hooks/usePermissions";
import {
    LayoutDashboard,
    Newspaper,
    Inbox,
    Award,
    Tag,
    MessageSquare,
    Settings,
    Globe,
    LogOut,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router";
import { useAdmin } from "../store";

const nav = [
    ["Overview", "", LayoutDashboard],
    ["Stories", "stories", Newspaper],
    ["Submissions", "submissions", Inbox],
    ["Nominations", "nominations", Award],
    ["Categories", "categories", Tag],
    ["Comments", "comments", MessageSquare],
    ["Settings", "settings", Settings],
] as const;

export default function Sidebar({ close }: { close: () => void }) {
    const can = usePermissions();
    const { data } = useAdmin();
    const go = useNavigate();
    return (
        <nav className="flex h-full flex-col gap-0.5 overflow-auto px-[14px] py-6">
            <strong>TBR.</strong>
            <small>Stories dashboard</small>
            {nav.map(([name, path, Icon]) => {
                if (!can(path || "overview")) return null;
                const count =
                    path === "submissions" || path === "nominations"
                        ? data[path].filter((s) => s.status === "New").length
                        : 0;
                return (
                    <NavLink end={!path} key={name} to={"/admin" + (path ? "/" + path : "")} onClick={close}>
                        <Icon />
                        {name}
                        {count > 0 && <b>{count}</b>}
                    </NavLink>
                );
            })}
            <a href="/">
                <Globe />
                View website
            </a>
            <button onClick={() => go("/admin/login", { state: { logout: true } })}>
                <LogOut />
                Sign out
            </button>
        </nav>
    );
}
