import StoryActions from "./components/StoryActions";
import { useState } from "react";
import { Link, useSearchParams } from "react-router";
import { Ellipsis } from "lucide-react";
import { useAdmin, dateLabel } from "@/features/admin/store";
import { Badge, Heading, Modal, Tabs } from "@/features/admin/components/Shared";

export default function Stories() {
    const {
        data: { stories, profile, categories },
    } = useAdmin();
    const [params, set] = useSearchParams();
    const status = params.get("status") || "All";
    const [menu, show] = useState("");
    const [category, filter] = useState(""),
        [q, search] = useState(""),
        [ascending, sort] = useState(false),
        [page, jump] = useState(0);
    const items = stories
        .filter(
            (s) =>
                (status === "All" || status === s.status) &&
                (!category || category === s.category) &&
                s.title.toLowerCase().includes(q.toLowerCase()),
        )
        .sort((a, b) => (ascending ? a.date - b.date : b.date - a.date));
    const index = Math.max(0, Math.min(page, Math.ceil(items.length / 6) - 1));
    function showDrafts() {
        set({ status: "Draft" });
        search("");
        filter("");
        sort(false);
        jump(0);
    }
    return (
        <>
            <Heading title="Stories" sub="Create, edit and publish TBR Stories.">
                <Link className="primary" to="/admin/stories/new">
                    + Create Story
                </Link>
            </Heading>
            <Tabs
                items={["All", "Published", "In Review", "Draft"]}
                value={status}
                select={(status) => {
                    set({ status });
                    jump(0);
                }}
            />
            <section className="card storyList">
                <div className="storyRow labels">
                    <input
                        type="search"
                        aria-label="Search title"
                        placeholder="Title"
                        value={q}
                        onChange={(e) => {
                            search(e.target.value);
                            jump(0);
                        }}
                    />
                    <select
                        aria-label="Category"
                        value={category}
                        onChange={(e) => {
                            filter(e.target.value);
                            jump(0);
                        }}
                    >
                        <option value="">Category</option>
                        {categories.map((c) => (
                            <option key={c}>{c}</option>
                        ))}
                    </select>
                    <span>Status</span>
                    <button onClick={() => sort(!ascending)}>Date {ascending ? "↑" : "↓"}</button>
                </div>
                {items.slice(index * 6, index * 6 + 6).map((s) => (
                    <div className="storyRow" key={s.id}>
                        <Link className="identity" to={"/admin/stories/" + s.id}>
                            {s.cover && <img src={s.cover} alt="" />}
                            <strong>{s.title || "Untitled story"}</strong>
                        </Link>
                        <span>{s.category}</span>
                        <Badge value={s.status} />
                        <span>{dateLabel(s.date, profile.timezone)}</span>
                        <div className="tools">
                            <StoryActions story={s} close={() => show("")} onDuplicate={showDrafts} />
                        </div>
                        <button className="mobile" aria-label="Story actions" onClick={() => show(s.id)}>
                            <Ellipsis />
                        </button>
                        {menu === s.id && (
                            <Modal title="Story actions" close={() => show("")}>
                                <div className="line">
                                    <StoryActions story={s} close={() => show("")} onDuplicate={showDrafts} />
                                </div>
                            </Modal>
                        )}
                    </div>
                ))}
                {!items.length && "No matching stories"}
            </section>
            {items.length > 6 && (
                <div className="line paging">
                    <button disabled={!index} onClick={() => jump(index - 1)}>
                        ← Previous
                    </button>
                    {index + 1} / {Math.ceil(items.length / 6)}
                    <button disabled={(index + 1) * 6 >= items.length} onClick={() => jump(index + 1)}>
                        Next →
                    </button>
                </div>
            )}
        </>
    );
}
