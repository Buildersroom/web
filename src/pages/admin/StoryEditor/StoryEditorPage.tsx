import { usePermissions } from "@/features/admin/auth/hooks/usePermissions";
import { required } from "./data/publishRequirements";
import { useUnsavedChanges } from "./hooks/useUnsavedChanges";
import EditorHeader from "./components/EditorHeader";
import StoryDetails from "./components/StoryDetails";
import PublishChecklist from "./components/PublishChecklist";
import StoryPreview from "./components/StoryPreview";
import { useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router";
import { useEditor, EditorContent } from "@tiptap/react";
import Placeholder from "@tiptap/extension-placeholder";
import { useImagePicker } from "@/features/admin/stories/hooks/useImagePicker";
import Toolbar from "@/features/admin/stories/components/Toolbar";
import { useAdmin } from "@/features/admin/store";
import { Modal } from "@/features/admin/components/Shared";
import type { Story } from "@/features/admin/stories/types";
import { draft } from "@/features/admin/stories/data/stories";
import { ready } from "@/features/admin/stories/schemas/validation";
import { blocks, controls, insert, move } from "@/features/admin/stories/blocks";
import { extensions } from "./extensions";

export default function EditorPage() {
    const { id } = useParams();
    const { data } = useAdmin();
    const saved = data.stories.find((s) => s.id === id);
    return saved || id === "new" ? (
        <Composer saved={saved} />
    ) : (
        <Link to="/admin/stories">Story not found · Back to stories</Link>
    );
}
function Composer({ saved }: { saved?: Story }) {
    const can = usePermissions();
    const { data, update } = useAdmin();
    const go = useNavigate();
    const [params] = useSearchParams();
    const [story, set] = useState(() => saved ?? draft(data.categories[0]));
    const { dirty, mark } = useUnsavedChanges();
    const [preview, show] = useState(params.has("preview"));
    const [at, choose] = useState<number | null>(null);
    const [moving, select] = useState<number | null>(null);
    const { file, pick, busy, readImage } = useImagePicker();
    const [error, warn] = useState("");

    function change(patch: Partial<Story>) {
        mark(true);
        set((old) => ({ ...old, ...patch }));
        warn("");
    }
    const [blockControls] = useState(() =>
        controls((action, i, instance) => {
            if (action === "Insert block") choose(i);
            else if (action === "Move block") select(i);
            else if (action === "Replace image") pick("replace", i);
            else move(instance, i, action === "Remove block" ? null : i + (action === "Move up" ? -1 : 1));
        }),
    );
    const editor = useEditor({
        extensions: [
            blockControls,
            ...extensions,
            Placeholder.configure({ placeholder: "Write your story...", showOnlyCurrent: false }),
        ],
        content: story.body,
        shouldRerenderOnTransaction: true,
        onUpdate: ({ editor }) => change({ body: editor.getJSON() }),
        editorProps: { attributes: { "aria-label": "Story body" } },
    });
    if (!editor) return null;
    const count = editor.getText({ blockSeparator: " " }).trim().split(/\s+/).filter(Boolean).length;
    const checks = ready(story);
    const save = (publish: boolean) => {
        if (publish && !can("publish")) return;
        const missing = checks.indexOf(false);
        if (publish && missing >= 0) {
            warn("Complete before publishing · " + required[missing]);
            const el = document.getElementById(["title", "excerpt", "founder", "cover", "body"][missing]);
            el?.scrollIntoView({ block: "center" });
            if (missing === 4) editor.commands.focus();
            else el?.focus();
            return;
        }
        const next: Story = {
            ...story,
            date: Date.now(),
            status: publish ? "Published" : story.status,
            live: publish ? undefined : saved?.status === "Published" ? (saved.live ?? saved) : undefined,
            published: publish ? (story.published ?? Date.now()) : story.published,
        };
        mark(false);
        set(next);
        warn("");
        update({
            stories: [next, ...data.stories.filter((s) => s.id !== story.id)],
            event: (publish ? "Published " : "Saved ") + (story.title || "Untitled story"),
        });
        if (!saved) go("/admin/stories/" + story.id, { replace: true });
    };
    function add(type: string) {
        const index = at ?? editor!.state.doc.childCount;
        choose(null);
        if (type === "Image") pick("insert", index);
        else insert(editor!, type, index);
    }
    const pills = (
        <div className="addBlocks mt-2.5 flex flex-wrap gap-2">
            {blocks.map((b) => (
                <button key={b} onClick={() => add(b)}>
                    + {b}
                </button>
            ))}
        </div>
    );
    return (
        <>
            <input
                hidden
                ref={file}
                type="file"
                accept="image/png,image/jpeg"
                onChange={(e) => readImage(e, editor, (cover) => change({ cover }), warn)}
            />
            <EditorHeader
                status={story.status}
                saved={!!saved}
                dirty={dirty}
                busy={busy}
                save={save}
                preview={() => show(true)}
            />
            {error && (
                <div role="alert" className="danger">
                    {error}
                </div>
            )}
            <div className="composer grid grid-cols-1 items-start gap-[18px] min-[861px]:grid-cols-[minmax(0,2.18fr)_minmax(290px,1fr)] min-[1301px]:gap-8">
                <section className="card paper">
                    <Toolbar editor={editor} />
                    <div className="content">
                        {(["title", "excerpt"] as const).map((key, i) => (
                            <textarea
                                key={key}
                                id={key}
                                aria-label={required[i]}
                                rows={1}
                                placeholder={
                                    i
                                        ? "Short intro: one or two sentences that introduce the story"
                                        : "Give your story a title"
                                }
                                value={story[key]}
                                onChange={(e) => change({ [key]: e.target.value })}
                            />
                        ))}
                        <EditorContent id="body" editor={editor} />
                        <div className="add">Add to your story{pills}</div>
                    </div>
                </section>
                <div className="side grid min-w-0 gap-6">
                    <StoryDetails story={story} change={change} upload={() => pick("cover")} />
                    <PublishChecklist required={required} checks={checks} count={count} />
                </div>
            </div>
            {preview && (
                <Modal
                    title="Preview"
                    close={() => (params.has("preview") ? go("/admin/stories") : show(false))}
                >
                    <StoryPreview story={story} />
                </Modal>
            )}
            {at !== null && (
                <Modal title="Add to your story" close={() => choose(null)}>
                    {pills}
                </Modal>
            )}
            {moving !== null && (
                <Modal title="Move block" close={() => select(null)}>
                    <div className="line">
                        {["Move up", "Move down", "Remove block"].map((name, i) => (
                            <button
                                key={name}
                                disabled={
                                    (i === 0 && moving === 0) ||
                                    (i === 1 && moving === editor.state.doc.childCount - 1)
                                }
                                onClick={() => {
                                    move(editor, moving, i === 2 ? null : moving + (i ? 1 : -1));
                                    select(null);
                                }}
                            >
                                {name}
                            </button>
                        ))}
                    </div>
                </Modal>
            )}
        </>
    );
}
