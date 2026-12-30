import type { Story } from "../types";
import type { JSONContent } from "@tiptap/core";
export function paragraph(text = ""): JSONContent {
    return text.trim() ? { type: "paragraph", content: [{ type: "text", text }] } : { type: "paragraph" };
}
export function draft(category: string): Story {
    return {
        id: crypto.randomUUID(),
        title: "",
        excerpt: "",
        founder: "",
        company: "",
        country: "",
        category,
        cover: "",
        body: { type: "doc", content: [paragraph()] },
        date: Date.now(),
        status: "Draft",
    };
}
const samples = [
    [
        "favour",
        "She started with a problem no one around her was solving.",
        "Favour Tom",
        "Releaf",
        "Nigeria",
        "Journeys",
        "Published",
        "When Favour Tom returned to Nigeria, she kept noticing the same overlooked problem.",
    ],
    [
        "ibrahim",
        "Turning local ideas into global products.",
        "Ibrahim Ali",
        "MediLink",
        "Kenya",
        "Ideas",
        "Published",
        "The first prototype connected just two clinics in Nairobi.",
    ],
    [
        "nandi",
        "Building community beyond borders.",
        "Nandi Dlamini",
        "Kinship Labs",
        "South Africa",
        "People",
        "In Review",
        "A shared workspace in Cape Town grew into a network of founders.",
    ],
    [
        "ada",
        "From a small town to a global healthtech platform.",
        "Ada Mensah",
        "Careline",
        "Ghana",
        "Journeys",
        "Draft",
        "One patient’s search for a doctor inspired a new way to book appointments.",
    ],
    [
        "david",
        "Using AI to solve real problems in African agriculture.",
        "David Eze",
        "FarmBridge",
        "Nigeria",
        "Impact",
        "Published",
        "David started by walking the fields alongside farmers.",
    ],
    [
        "ada",
        "What building for five years taught her about starting again.",
        "Ada Mensah",
        "Careline",
        "Ghana",
        "Journeys",
        "In Review",
        "After five years Ada went back to her first customers.",
    ],
] as const;
const topics = [
    "Finding the first ten customers",
    "Building a local team",
    "Learning from a failed launch",
    "Making technology accessible",
    "Expanding into new markets",
    "Designing with the community",
    "Starting with a small budget",
    "Opening a second office",
    "Testing an idea in the field",
    "Training the next generation",
];
export const stories: Story[] = Array.from({ length: 56 }, (_, i) => {
    const [photo, title, founder, company, country, category, state, text] = samples[i < 6 ? i : i % 5];
    const cover = "/images/" + photo + ".png";
    const date = Date.now() - Math.floor((i * i) / 19 + i / 2) * 86400000;
    const status = i < 6 ? state : i % 10 === 0 ? "Draft" : "Published";
    return {
        id: String(i),
        title: i < 6 ? title : topics[Math.floor((i - 6) / 5)] + " at " + company,
        founder,
        company,
        country,
        category,
        cover,
        status,
        date,
        published: status === "Published" ? date : undefined,
        excerpt: i
            ? "Inside " + founder + "’s journey building " + company + "."
            : "Inside Favour Tom’s journey building Releaf and what it took to turn an overlooked problem into something people use.",
        body: {
            type: "doc",
            content: [
                paragraph(text),
                { type: "image", attrs: { src: cover, alt: founder } },
                { ...paragraph("A personal starting point."), type: "heading", attrs: { level: 2 } },
                paragraph(
                    i
                        ? "The first step was listening to people in the community."
                        : "Favour’s interest in skincare wasn’t just business.",
                ),
                {
                    type: "blockquote",
                    content: [paragraph("It made me realize this wasn’t just a business idea.")],
                },
            ],
        },
    };
});
