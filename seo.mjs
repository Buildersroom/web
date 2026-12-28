import { readFile, writeFile, mkdir } from "node:fs/promises";
import { build, loadEnv } from "vite";
import { pages } from "./src/app/routes/seo.ts";

await build({
    build: {
        ssr: "src/prerender.tsx",
        outDir: "node_modules/.tmp/buildersroom-ssr",
        rolldownOptions: { output: { entryFileNames: "render.mjs" } },
    },
});
const { render } = await import("./node_modules/.tmp/buildersroom-ssr/render.mjs");
const env = loadEnv("production", process.cwd());
const origin = env.VITE_FRONTEND_SITE_URL ? new URL(env.VITE_FRONTEND_SITE_URL).origin : "";
const html = await readFile("dist/index.html", "utf8");
for (const path of [...Object.keys(pages), "/404"]) {
    const { head, body } = render(path);
    const dir = path === "/404" ? "dist" : "dist" + path;
    await mkdir(dir, { recursive: true });
    await writeFile(
        dir + (path === "/404" ? "/404.html" : "/index.html"),
        html
            .replace(/<title>.*?<\/title>/, () => head)
            .replace('<div id="root"></div>', () => `<div id="root" data-page="${path}">${body}</div>`),
    );
}
if (origin) {
    const urls = Object.keys(pages)
        .map((path) => `<url><loc>${origin}${path}</loc></url>`)
        .join("\n");
    await writeFile(
        "dist/sitemap.xml",
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`,
    );
}
await writeFile(
    "dist/robots.txt",
    "User-agent: *\nAllow: /\n" + (origin ? "Sitemap: " + origin + "/sitemap.xml\n" : ""),
);
