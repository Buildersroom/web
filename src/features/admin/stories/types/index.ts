import type { JSONContent } from "@tiptap/core";
export type Story = {
    id: string;
    title: string;
    excerpt: string;
    founder: string;
    company: string;
    country: string;
    category: string;
    cover: string;
    body: JSONContent;
    status: "Draft" | "Published" | "In Review";
    date: number;
    published?: number;
    live?: Story;
};
