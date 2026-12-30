import { useState } from "react";
import { useAdmin } from "@/features/admin/store";
import { Tabs } from "@/features/admin/components/Shared";

export default function PublishingTrend() {
    const {
        data: { stories, profile },
    } = useAdmin();
    const [range, set] = useState("7 days");
    const zone = profile.timezone;
    const local = (date: number) => new Date(new Date(date).toLocaleString("en-US", { timeZone: zone }));
    const [today] = useState(Date.now);
    const now = local(today);
    const monthly = range === "6 months",
        weekly = range === "4 weeks";
    const buckets = Array.from({ length: monthly ? 6 : weekly ? 4 : 7 }, (_, i) => {
        const end = new Date(
            now.getFullYear(),
            now.getMonth() + (monthly ? i - 4 : 0),
            monthly ? 1 : now.getDate() + 1 + (i - (weekly ? 3 : 6)) * (weekly ? 7 : 1),
        );
        const start = new Date(end);
        if (monthly) start.setMonth(start.getMonth() - 1);
        else start.setDate(start.getDate() - (weekly ? 7 : 1));
        const count = stories.filter(
            (s) => s.published && local(s.published) >= start && local(s.published) < end,
        ).length;
        return {
            count,
            start,
            label: monthly
                ? start.toLocaleString("en", { month: "short" })
                : weekly
                  ? start.toLocaleDateString("en", { month: "short", day: "numeric" })
                  : start.toLocaleString("en", { weekday: "short" }),
        };
    });
    return (
        <section className="card">
            <div className="line">
                <h2>Stories published</h2>
                <Tabs items={["7 days", "4 weeks", "6 months"]} value={range} select={set} />
            </div>
            <div className="bars">
                {buckets.map((b) => (
                    <div
                        key={b.label}
                        tabIndex={0}
                        title={b.start.toDateString() + " · " + b.count}
                        style={{
                            height: (b.count * 85) / Math.max(1, ...buckets.map((x) => x.count)) + "%",
                        }}
                    >
                        <strong>{b.count}</strong>
                        <span>{b.label}</span>
                    </div>
                ))}
            </div>
        </section>
    );
}
