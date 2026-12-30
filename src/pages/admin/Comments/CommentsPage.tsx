import { states } from "./data/statuses";
import ModerationActions from "./components/ModerationActions";
import { useState } from "react";
import { useAdmin } from "@/features/admin/store";
import { Heading, Tabs } from "@/features/admin/components/Shared";

export default function Comments() {
    const {
        data: { comments },
    } = useAdmin();

    const [status, set] = useState(states[0]),
        [q, search] = useState(""),
        [post, filter] = useState(""),
        [ids, select] = useState<string[]>([]);
    const rows = comments.filter(
        (c) =>
            c.status === status &&
            (!post || post === c.post) &&
            (c.author + " " + c.text).toLowerCase().includes(q.toLowerCase()),
    );
    return (
        <>
            <Heading title="Comments" sub="Moderate discussions on blog posts." />
            <Tabs
                items={states}
                value={status}
                select={(v) => {
                    set(v);
                    select([]);
                }}
                counts={comments.map((c) => c.status)}
            />
            <section className="card">
                <div className="line">
                    <input
                        placeholder="Search author or text"
                        value={q}
                        onChange={(e) => {
                            search(e.target.value);
                            select([]);
                        }}
                    />
                    <select
                        value={post}
                        onChange={(e) => {
                            filter(e.target.value);
                            select([]);
                        }}
                    >
                        <option value="">All posts</option>
                        {[...new Set(comments.map((c) => c.post))].map((p) => (
                            <option key={p}>{p}</option>
                        ))}
                    </select>
                </div>
                {!!ids.length && (
                    <div className="row">
                        {ids.length} selected
                        <ModerationActions selected={ids} status={status} reset={() => select([])} />
                    </div>
                )}
                {rows.map((c) => (
                    <article className="row" key={c.id}>
                        <input
                            type="checkbox"
                            aria-label={"Select " + c.author}
                            checked={ids.includes(c.id)}
                            onChange={(e) =>
                                select(e.target.checked ? [...ids, c.id] : ids.filter((x) => x !== c.id))
                            }
                        />
                        <div>
                            <strong>{c.author}</strong> · {c.post}
                            {c.parent && <p>Reply to “{c.parent}”</p>}
                            <p>{c.text}</p>
                        </div>
                        <ModerationActions selected={[c.id]} status={status} reset={() => select([])} />
                    </article>
                ))}
                {!rows.length && <p>No matching comments</p>}
            </section>
        </>
    );
}
