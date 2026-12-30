import type { Story } from "@/features/admin/stories/types";
import { useAdmin } from "@/features/admin/store";
type Props = { story: Story; change: (patch: Partial<Story>) => void; upload: () => void };

export default function StoryDetails({ story, change, upload }: Props) {
    const { data } = useAdmin();
    return (
        <>
            <section className="card editorFields grid max-w-[680px] gap-[18px]">
                <h2>Story details</h2>
                {(["founder", "company", "country"] as const).map((key, i) => (
                    <label key={key}>
                        {["Who is this story about?", "Company", "Country"][i]}
                        <input
                            id={key}
                            value={story[key]}
                            onChange={(e) => change({ [key]: e.target.value })}
                        />
                    </label>
                ))}
                <label>
                    Category
                    <select value={story.category} onChange={(e) => change({ category: e.target.value })}>
                        {data.categories.map((c) => (
                            <option key={c}>{c}</option>
                        ))}
                    </select>
                </label>
            </section>
            <section className="card">
                <h2>Cover image</h2>
                <div className="cover">
                    {story.cover ? <img src={story.cover} alt="Story cover" /> : "No image yet"}
                </div>
                <button id="cover" className="actionOutline" onClick={upload}>
                    {story.cover ? "Replace" : "Upload"} image
                </button>
                {story.cover && (
                    <button className="actionOutline danger" onClick={() => change({ cover: "" })}>
                        Remove
                    </button>
                )}
            </section>
        </>
    );
}
