import { usePermissions } from "@/features/admin/auth/hooks/usePermissions";
import EntryDetails from "./components/EntryDetails";
import { useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router";
import EntryRow from "./components/EntryRow";
import { useAdmin } from "@/features/admin/store";
import { Heading, Tabs } from "@/features/admin/components/Shared";
import { draft, paragraph } from "@/features/admin/stories/data/stories";
import type { Entry } from "@/features/admin/submissions/types";

export default function Queue({ kind }: { kind: "submissions" | "nominations" }) {
    const can = usePermissions();
    const { data, update } = useAdmin();
    const rows = data[kind],
        nom = kind === "nominations";
    const { id } = useParams(),
        go = useNavigate();
    const [params, set] = useSearchParams();
    const status = params.get("status") || "All";
    const [q, search] = useState("");
    const detail = rows.find((r) => r.id === id);
    const visible = rows.filter(
        (r) =>
            (status === "All" || status === r.status) &&
            [r.name, r.company, r.country, r.by].join(" ").toLowerCase().includes(q.toLowerCase()),
    );
    const path = "/admin/" + kind;
    function close() {
        go(path + window.location.search);
    }
    function change(row: Entry, next: string) {
        const reason = next === "Declined" ? prompt("Private reason for declining") : undefined;
        if (reason === null) return;
        const story =
            next === "Converted"
                ? {
                      ...draft(data.categories[0]),
                      title: row.name + " · " + row.company,
                      company: row.company,
                      country: row.country,
                      founder: row.name,
                      excerpt: row.summary,
                      cover: row.photo || "",
                      body: { type: "doc", content: [paragraph(row.project), paragraph(row.journey)] },
                  }
                : undefined;
        update({
            [kind]: rows.map((r) => (r === row ? { ...r, status: next, reason, storyId: story?.id } : r)),
            ...(story ? { stories: [story, ...data.stories] } : {}),
            event: row.name + " · " + next,
        });
        if (story) go("/admin/stories/" + story.id);
        else if (id) close();
    }
    function action(row: Entry) {
        if (!nom && row.status !== "New" && !can("stories")) return null;
        if (row.storyId)
            return (
                <button className="primary" onClick={() => go("/admin/stories/" + row.storyId)}>
                    View story
                </button>
            );
        if (row.status !== "New" && row.status !== "Reviewing") return null;
        const decision = nom ? "Approved" : "Converted";
        const next = row.status === "New" ? "Reviewing" : decision;
        return (
            next && (
                <button className="primary" onClick={() => change(row, next)}>
                    {next === "Reviewing" ? "Start review" : nom ? "Approve" : "Create draft"}
                </button>
            )
        );
    }
    return (
        <>
            <Heading
                title={nom ? "Nominations" : "Submissions"}
                sub={nom ? "Builders nominated by the community." : "Founder stories submitted for review."}
            />
            <div className="line filters">
                <Tabs
                    value={status}
                    items={["All", "New", "Reviewing", nom ? "Approved" : "Converted", "Declined"]}
                    counts={rows.map((r) => r.status)}
                    select={(status) => set({ status })}
                />
                {!nom && (
                    <input placeholder="Search founders" value={q} onChange={(e) => search(e.target.value)} />
                )}
            </div>
            <section className="card">
                <div className="queue labels">
                    <span>{nom ? "Builder" : "Founder"}</span>
                    <span>Summary</span>
                    <span>{nom ? "Nominated by" : "Role"}</span>
                    <span>Status</span>
                    <span>Date</span>
                </div>
                {visible.map((r) => (
                    <EntryRow
                        key={r.id}
                        entry={r}
                        timezone={data.profile.timezone}
                        open={() => go(path + "/" + r.id + window.location.search)}
                    >
                        {action(r)}
                    </EntryRow>
                ))}
                {!visible.length && "No matching records"}
            </section>
            {detail && (
                <EntryDetails detail={detail} close={close} decline={() => change(detail, "Declined")}>
                    {action(detail)}
                </EntryDetails>
            )}
        </>
    );
}
