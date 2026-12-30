import { useEditor, EditorContent } from "@tiptap/react";
import type { Story } from "@/features/admin/stories/types";
import { extensions } from "../extensions";

export default function StoryPreview({ story }: { story: Story }) {
    const editor = useEditor({ extensions, content: story.body, editable: false });
    return (
        <article className="reading">
            <h1>{story.title}</h1>
            <p>{story.excerpt}</p>
            {story.cover && <img src={story.cover} alt="" />}
            <EditorContent editor={editor} />
        </article>
    );
}
