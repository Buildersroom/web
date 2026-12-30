import type { RouteObject } from "react-router";
import { Layout } from "@/layouts/Layout";
import { HomePage } from "@/pages/landing/Home/HomePage";
import { StoriesPage } from "@/pages/landing/Stories/StoriesPage";
import { CommunityPage } from "@/pages/landing/Community/CommunityPage";
import { CampusPage } from "@/pages/landing/Campus/CampusPage";
import { PartnerPage } from "@/pages/landing/Partner/PartnerPage";
import { NominatePage } from "@/pages/landing/Nominate/NominatePage";
import { SubmitStoryPage } from "@/pages/landing/SubmitStory/SubmitStoryPage";
import { EventsPage } from "@/pages/landing/Events/EventsPage";
import { NotFoundPage } from "@/pages/landing/NotFound/NotFoundPage";
import type { PagePath } from "./seo";

const pages = {
    "/": HomePage,
    "/stories": StoriesPage,
    "/communities": CommunityPage,
    "/campus": CampusPage,
    "/partner": PartnerPage,
    "/nominate": NominatePage,
    "/submit-story": SubmitStoryPage,
    "/events": EventsPage,
} satisfies Record<PagePath, React.ComponentType>;

export const routes: RouteObject[] = [
    { path: "/admin/*", lazy: () => import("@/layouts/AdminLayout") },
    {
        path: "/",
        Component: Layout,
        children: [
            ...Object.entries(pages).map(([path, Component]) => ({ path, Component })),
            {
                path: "*",
                Component: NotFoundPage,
            },
        ],
    },
];
