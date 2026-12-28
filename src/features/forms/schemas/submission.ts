import { z } from "zod";

const required = (label: string) =>
    z
        .string()
        .trim()
        .min(1, label + " is required.");
const email = z.string().trim().pipe(z.email("Enter a valid email address."));
const contact = z.object({ email, name: required("Your name") });
const story = contact.extend({
    company: z.string(),
    country: z.string(),
    story: required("Your reason for sharing this story"),
});

export const schemas = {
    newsletter: z.object({ email }),
    request: contact.extend({ message: z.string() }),
    nomination: story.extend({ builder: required("Builder’s name"), sector: z.string(), links: z.string() }),
    story: story.extend({
        role: z.string(),
        website: z.union([z.literal(""), z.httpUrl("Enter a valid website URL.")]),
        project: required("Project description"),
        journey: z.string(),
        photo: z
            .file()
            .max(5 * 1024 * 1024, "Choose an image up to 5 MB.")
            .mime(["image/jpeg", "image/png"], "Choose a JPG or PNG image.")
            .optional(),
    }),
};

export type FormType = keyof typeof schemas;
