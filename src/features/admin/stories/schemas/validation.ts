import type { Story } from "../types";
export const ready = (s: Story) => [
    !!s.title.trim(),
    !!s.excerpt.trim(),
    !!s.founder.trim(),
    !!s.cover,
    !!s.body.content?.some((n) => n.type === "paragraph" && n.content?.some((t) => t.text?.trim())),
];
