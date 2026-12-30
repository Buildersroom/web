import { usePermissions } from "@/features/admin/auth/hooks/usePermissions";
import PublishingTrend from "./sections/PublishingTrend";
import RecentRecords from "./sections/RecentRecords";
import { useState } from "react";
import { Link } from "react-router";
import { useAdmin } from "@/features/admin/store";
import { Heading } from "@/features/admin/components/Shared";

export default function Overview() {
    const can = usePermissions();
    const {
        data: { stories, submissions, categories, activity, profile },
    } = useAdmin();
    const zone = profile.timezone;
    const local = (date: number) => new Date(new Date(date).toLocaleString("en-US", { timeZone: zone }));
    const [today] = useState(Date.now);
    const now = local(today);
    const live = stories.filter((s) => s.status === "Published").map((s) => s.live ?? s);
    return (
        <>
            <Heading
                title={
                    "Good " +
                    (now.getHours() < 12 ? "morning" : now.getHours() < 18 ? "afternoon" : "evening") +
                    ", " +
                    profile.name +
                    "."
                }
                sub="Here’s what’s happening with TBR Stories."
            >
                {can("stories") && (
                    <Link className="primary" to="/admin/stories/new">
                        + Create Story
                    </Link>
                )}
            </Heading>
            <div className="stats mb-[22px] grid grid-cols-2 gap-3 min-[681px]:grid-cols-4 min-[681px]:gap-[22px]">
                {["Published", "Draft", "In Review", "New"].map((value, i) => (
                    <SummaryCard
                        key={value}
                        value={value}
                        count={(i === 3 ? submissions : stories).filter((s) => s.status === value).length}
                        label={["Published stories", "Drafts", "In review", "New submissions"][i]}
                    />
                ))}
            </div>
            <div className="overview grid grid-cols-1 gap-[22px] min-[861px]:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
                <PublishingTrend />
                <section className="card">
                    <div className="line">
                        <h2>Categories</h2>
                        {can("categories") && <Link to="/admin/categories">Manage →</Link>}
                    </div>
                    {categories.map((c) => {
                        const n = live.filter((s) => s.category === c).length;
                        return (
                            <div key={c} className="row">
                                {c}
                                <progress value={n} max={live.length || 1} />
                                {n}
                            </div>
                        );
                    })}
                </section>
                <RecentRecords />
                {can("activity") && (
                    <section className="card">
                        <h2>Recent activity</h2>
                        {activity.slice(0, 6).map((a, i) => (
                            <div className="row" key={i}>
                                {a.text}
                                <span>
                                    {new Date(a.date).toLocaleString("en", {
                                        timeZone: zone,
                                        dateStyle: "medium",
                                        timeStyle: "short",
                                    })}
                                </span>
                            </div>
                        ))}
                    </section>
                )}
            </div>
        </>
    );
}

function SummaryCard({ value, label, count }: { value: string; label: string; count: number }) {
    const can = usePermissions();
    const section = value === "New" ? "submissions" : "stories";
    const content = (
        <>
            <strong>{count}</strong>
            {label}
        </>
    );
    return can(section) ? (
        <Link className="card" to={"/admin/" + section + "?status=" + value}>
            {content}
        </Link>
    ) : (
        <div className="card">{content}</div>
    );
}
