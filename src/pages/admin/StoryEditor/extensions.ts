import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import { custom } from "@/features/admin/stories/blocks";
export const extensions = [
    StarterKit.configure({
        link: { openOnClick: false },
        heading: { levels: [2] },
        trailingNode: false,
        codeBlock: false,
        code: false,
        strike: false,
        underline: false,
    }),
    Image.configure({ allowBase64: true }),
    ...custom,
];
