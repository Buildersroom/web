import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "url";
import { pages } from "./src/app/routes/seo.ts";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
    plugins: [
        react(),
        tailwindcss(),
        {
            name: "preview-prerendered-pages",
            configurePreviewServer(server) {
                server.middlewares.use((req, _res, next) => {
                    const path = req.url?.split("?")[0].replace(/\/$/, "");
                    if (path && Object.hasOwn(pages, path)) req.url = path + "/index.html";
                    next();
                });
            },
        },
    ],
    build: {
        rolldownOptions: {
            output: {
                codeSplitting: {
                    groups: [
                        {
                            name: "motion",
                            test: /node_modules\/(motion|framer-motion|motion-dom|motion-utils)\//,
                        },
                    ],
                },
            },
        },
    },
    resolve: {
        alias: {
            "@": fileURLToPath(new URL("/src", import.meta.url)),
        },
    },
});
