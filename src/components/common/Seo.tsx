import type { SeoProps } from "./types";
import { Helmet } from "react-helmet";
import { metadata } from "@/app/routes/seo";

export function Seo({ pathname }: SeoProps) {
    const origin = import.meta.env.VITE_FRONTEND_SITE_URL
        ? new URL(import.meta.env.VITE_FRONTEND_SITE_URL).origin
        : typeof window === "undefined"
          ? ""
          : window.location.origin;
    const { title, url, meta } = metadata(pathname.replace(/\/$/, "") || "/", origin);
    const tags = Object.entries(meta)
        .filter(([key]) => origin || (key !== "og:url" && !key.endsWith(":image")))
        .map(([key, content]) =>
            key.startsWith("og:") ? { property: key, content } : { name: key, content },
        );
    return (
        <Helmet
            title={title}
            meta={tags}
            link={origin && meta.robots !== "noindex" ? [{ rel: "canonical", href: url }] : []}
        />
    );
}
