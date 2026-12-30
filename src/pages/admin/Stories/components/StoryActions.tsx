import { usePermissions } from "@/features/admin/auth/hooks/usePermissions";
import { Link } from "react-router";
import { SquarePen, Eye, Copy, Trash2 } from "lucide-react";
import { useAdmin } from "@/features/admin/store";
import type { Story } from "@/features/admin/stories/types";
import { ready } from "@/features/admin/stories/schemas/validation";

type Props = { story: Story; close: () => void; onDuplicate: () => void };

export default function StoryActions({ story: s, close, onDuplicate }: Props) {
    const can = usePermissions();
    const {
        data: { stories, submissions },
        update,
    } = useAdmin();
    const path = "/admin/stories/" + s.id;
    const live = s.status === "Published";
    return (
        <>
            <Link aria-label="Edit" to={path}>
                <SquarePen />
            </Link>
            <Link aria-label="Preview" to={path + "?preview=1"}>
                <Eye />
            </Link>
            <button
                aria-label="Duplicate"
                onClick={() => {
                    close();
                    update({
                        stories: [
                            {
                                ...s,
                                id: crypto.randomUUID(),
                                title: s.title + " (copy)",
                                status: "Draft",
                                date: Date.now(),
                                published: undefined,
                                live: undefined,
                            },
                            ...stories,
                        ],
                        event: "Duplicated " + s.title,
                    });
                    onDuplicate();
                }}
            >
                <Copy />
            </button>
            {can("publish") && (
                <button
                    className="actionOutline"
                    onClick={() => {
                        if (!live && !ready(s).every(Boolean))
                            return alert("Open the editor to complete the publishing checklist.");
                        close();
                        const next: Story = {
                            ...s,
                            status: live ? "Draft" : "Published",
                            live: undefined,
                            date: Date.now(),
                            published: s.published ?? Date.now(),
                        };
                        update({
                            stories: [next, ...stories.filter((x) => x !== s)],
                            event: (live ? "Unpublished " : "Published ") + s.title,
                        });
                    }}
                >
                    {live ? "Unpublish" : "Publish"}
                </button>
            )}
            {can("deleteStories") && (
                <button
                    aria-label="Delete"
                    className="danger"
                    onClick={() => {
                        if (confirm("Delete “" + s.title + "”?")) {
                            close();
                            update({
                                stories: stories.filter((x) => x !== s),
                                submissions: submissions.map((r) =>
                                    r.storyId === s.id
                                        ? { ...r, storyId: undefined, status: "Reviewing" }
                                        : r,
                                ),
                                event: "Deleted " + s.title,
                            });
                        }
                    }}
                >
                    <Trash2 />
                </button>
            )}{" "}
        </>
    );
}
