import { Extension, Node, type Editor, type JSONContent } from "@tiptap/core";
import { Plugin, TextSelection } from "@tiptap/pm/state";
import { Decoration, DecorationSet } from "@tiptap/pm/view";
import { paragraph } from "./data/stories";
function container(name: string, content: string) {
    return Node.create({
        name,
        content,
        group: name === "cell" ? undefined : "block",
        isolating: true,
        parseHTML: () => [{ tag: 'div[data-block="' + name + '"]' }],
        renderHTML: () => ["div", { "data-block": name }, 0],
    });
}
export const custom = [
    container("columns", "cell cell"),
    container("cell", "paragraph+"),
    container("highlight", "paragraph+"),
];
export const blocks = ["Paragraph", "Heading", "Image", "Quote", "Columns", "Highlight box", "Divider line"];
const labels: Record<string, string> = {
    paragraph: "Text",
    heading: "Heading",
    image: "Image",
    blockquote: "Quote",
    columns: "Columns",
    highlight: "Highlight box",
    horizontalRule: "Divider line",
    bulletList: "Bulleted list",
    orderedList: "Numbered list",
};
export function insert(editor: Editor, type: string, index: number, src?: string) {
    const content = [paragraph()];
    const templates: Record<string, JSONContent> = {
        Heading: { type: "heading", attrs: { level: 2 } },
        Image: { type: "image", attrs: { src } },
        Quote: { type: "blockquote", content },
        Columns: {
            type: "columns",
            content: [
                { type: "cell", content },
                { type: "cell", content },
            ],
        },
        "Highlight box": { type: "highlight", content },
        "Divider line": { type: "horizontalRule" },
    };
    const node = templates[type] ?? paragraph();
    const { doc, tr, schema } = editor.state;
    const pos = doc.resolve(0).posAtIndex(index);
    tr.insert(pos, schema.nodeFromJSON(node));
    tr.setSelection(TextSelection.near(tr.doc.resolve(pos + 1)));
    editor.view.dispatch(tr.scrollIntoView());
    editor.view.focus();
}
export function move(editor: Editor, index: number, target: number | null) {
    const { doc, tr } = editor.state;
    if (
        index < 0 ||
        index >= doc.childCount ||
        target === index ||
        (target !== null && (target < 0 || target >= doc.childCount))
    )
        return;
    const node = doc.child(index),
        from = doc.resolve(0).posAtIndex(index);
    tr.delete(from, from + node.nodeSize);
    if (target !== null) {
        const pos = tr.doc.resolve(0).posAtIndex(target);
        tr.insert(pos, node);
        tr.setSelection(TextSelection.near(tr.doc.resolve(pos + 1)));
    }
    editor.view.dispatch(tr);
    editor.view.focus();
}

type WidgetOptions = {
    type: string;
    index: number;
    total: number;
    end: boolean;
    action: (name: string, index: number) => void;
    drag: { index: number };
};

function widget({ type, index, total, end, action, drag }: WidgetOptions) {
    const wrap = document.createElement("div");
    wrap.className = end ? "blockEnd" : "blockStart";
    function button(text: string, name: string) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = text;
        btn.title = name;
        btn.setAttribute("aria-label", name);
        btn.onmousedown = (e) => {
            if (!btn.draggable) e.preventDefault();
        };
        btn.onclick = () => action(name, index);
        wrap.append(btn);
        return btn;
    }
    if (!end) {
        button("+", "Insert block");
        const handle = button("⠿", "Move block");
        handle.draggable = true;
        handle.ondragstart = (e) => {
            drag.index = index;
            e.dataTransfer?.setData("text/plain", String(index));
        };
        handle.ondragend = () => {
            drag.index = -1;
        };
        wrap.append(labels[type] || type);
    } else {
        if (type === "image") button("Replace image", "Replace image").className = "actionOutline";
        button("↑", "Move up").disabled = index === 0;
        button("↓", "Move down").disabled = index === total - 1;
        button("×", "Remove block");
    }
    return wrap;
}

// Widget decorations keep the controls out of the stored story document.
function blockPlugin(editor: Editor, action: WidgetOptions["action"]) {
    const drag = { index: -1 };
    return new Plugin({
        props: {
            decorations({ doc }) {
                const widgets: Decoration[] = [];
                const total = doc.childCount;
                doc.forEach((node, pos, index) => {
                    const type = node.type.name;
                    for (const end of [false, true]) {
                        const position = end ? pos + node.nodeSize : pos;
                        const render = () => widget({ type, index, total, end, action, drag });
                        widgets.push(
                            Decoration.widget(position, render, {
                                side: end ? -1 : 1,
                                key: [index, type, end, total].join("-"),
                                stopEvent: () => true,
                                ignoreSelection: true,
                            }),
                        );
                    }
                });
                return DecorationSet.create(doc, widgets);
            },
            handleDOMEvents: {
                dragover(_view, event) {
                    if (drag.index < 0) return false;
                    event.preventDefault();
                    return true;
                },
                drop(view, event) {
                    if (drag.index < 0) return false;
                    event.preventDefault();
                    let target = 0;
                    view.state.doc.forEach((_, pos, index) => {
                        const el = view.nodeDOM(pos);
                        if (el instanceof HTMLElement && el.getBoundingClientRect().top <= event.clientY)
                            target = index;
                    });
                    move(editor, drag.index, target);
                    drag.index = -1;
                    return true;
                },
            },
        },
    });
}

export function controls(action: (name: string, index: number, editor: Editor) => void) {
    return Extension.create({
        name: "blockControls",
        addProseMirrorPlugins() {
            return [blockPlugin(this.editor, (name, index) => action(name, index, this.editor))];
        },
    });
}
