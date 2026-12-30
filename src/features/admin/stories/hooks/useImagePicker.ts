import { useCallback, useRef, useState, type ChangeEvent } from "react";
import type { Editor } from "@tiptap/core";
import { insert } from "../blocks";

type Destination = { kind: "cover" | "insert" | "replace"; index: number };

async function imageSource(file: File) {
    if (!["image/jpeg", "image/png"].includes(file.type) || file.size > 5 * 1024 * 1024)
        throw new Error("Choose a JPG or PNG up to 5 MB.");
    const source = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = () => reject(new Error("Unable to read this image."));
        reader.onload = () => resolve(String(reader.result));
        reader.readAsDataURL(file);
    });
    const image = new Image();
    image.src = source;
    await image.decode().catch(() => {
        throw new Error("Invalid image. Try another file.");
    });
    return source;
}

export function useImagePicker() {
    const file = useRef<HTMLInputElement>(null);
    const destination = useRef<Destination>({ kind: "cover", index: 0 });
    const [busy, setBusy] = useState(false);

    const pick = useCallback((kind: Destination["kind"], index = 0) => {
        destination.current = { kind, index };
        file.current?.click();
    }, []);

    async function readImage(
        event: ChangeEvent<HTMLInputElement>,
        editor: Editor,
        setCover: (src: string) => void,
        warn: (message: string) => void,
    ) {
        const selected = event.target.files?.[0];
        event.target.value = "";
        if (!selected || busy) return;
        const { kind, index } = destination.current;
        const original = editor.state.doc;
        setBusy(true);
        try {
            const src = await imageSource(selected);
            if (editor.isDestroyed) return;
            if (kind === "cover") return setCover(src);
            if (original !== editor.state.doc)
                throw new Error("The story changed. Please select the image again.");
            if (kind === "insert") return insert(editor, "Image", index, src);
            const position = original.resolve(0).posAtIndex(index);
            if (original.nodeAt(position)?.type.name === "image") {
                editor.view.dispatch(editor.state.tr.setNodeMarkup(position, undefined, { src }));
            }
        } catch (error) {
            warn(error instanceof Error ? error.message : "Please try another image.");
        } finally {
            setBusy(false);
        }
    }
    return { file, pick, busy, readImage };
}
