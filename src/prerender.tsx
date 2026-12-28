import { Helmet } from "react-helmet";
import { AppProviders } from "./app/providers/AppProviders";
import { renderToString } from "react-dom/server";
import { createMemoryRouter, RouterProvider } from "react-router";
import { routes } from "./app/routes";

export function render(path: string) {
    const router = createMemoryRouter(routes, { initialEntries: [path] });
    try {
        const body = renderToString(
            <AppProviders>
                <RouterProvider router={router} />
            </AppProviders>,
        );
        const { title, meta, link } = Helmet.renderStatic();
        return { body, head: [title, meta, link].map((tag) => tag.toString()).join("\n    ") };
    } finally {
        router.dispose();
    }
}
