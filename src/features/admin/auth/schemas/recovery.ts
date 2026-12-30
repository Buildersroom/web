import { z } from "zod";

export const emailSchema = z.string().trim().toLowerCase().pipe(z.email("Enter a valid email address."));
export const resetSchema = z
    .object({
        password: z
            .string()
            .min(12, "Use at least 12 characters.")
            .refine((value) => !!value.trim(), "Enter a password."),
        confirmation: z.string(),
    })
    .refine((values) => values.password === values.confirmation, { message: "Passwords do not match." });
