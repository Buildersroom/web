import type { Editor } from "@tiptap/core";
import { Bold, Italic, Link2, List, ListOrdered, Quote, Undo2 } from "lucide-react";

export default function Toolbar({ editor }: { editor: Editor }) {
    const chain = () => editor.chain().focus();
    function link() {
        const value = prompt(
            "Link URL (leave blank to remove)",
            editor.getAttributes("link").href || "https://",
        );
        if (value === null) return;
        if (!value.trim()) {
            editor.chain().focus().extendMarkRange("link").unsetLink().run();
            return;
        }
        if (!URL.canParse(value) || !/^https?:\/\//i.test(value))
            return alert("Use a valid HTTP or HTTPS link.");
        editor.chain().focus().extendMarkRange("link").setLink({ href: value }).run();
    }

    const tools = [
        ["Heading", "heading", "Heading", () => chain().setHeading({ level: 2 }).run()],
        ["Text", "paragraph", "Text", () => chain().setParagraph().run()],
        ["Bold", "bold", <Bold key="Bold" />, () => chain().toggleBold().run()],
        ["Italic", "italic", <Italic key="Italic" />, () => chain().toggleItalic().run()],
        ["Link", "link", <Link2 key="Link2" />, link],
        ["Bulleted list", "bulletList", <List key="List" />, () => chain().toggleBulletList().run()],
        [
            "Numbered list",
            "orderedList",
            <ListOrdered key="ListOrdered" />,
            () => chain().toggleOrderedList().run(),
        ],
        ["Quote", "blockquote", <Quote key="Quote" />, () => chain().toggleBlockquote().run()],
        ["Undo", "undo", <Undo2 key="Undo2" />, () => chain().undo().run()],
    ] as const;

    return (
        <div className="toolbar" role="toolbar" aria-label="Formatting">
            {tools.map(([name, key, icon, run]) => (
                <button
                    key={name}
                    title={name}
                    aria-label={name}
                    disabled={
                        key === "undo"
                            ? !editor.can().undo()
                            : editor.isActive("image") || editor.isActive("horizontalRule")
                    }
                    aria-pressed={editor.isActive(key)}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => run()}
                >
                    {icon}
                </button>
            ))}
            <span>Select some text to format it</span>
        </div>
    );
}
