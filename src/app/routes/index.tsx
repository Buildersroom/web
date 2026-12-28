import type { RouteObject } from "react-router";
import { Layout } from "@/layouts/Layout";
import { HomePage } from "@/pages/Home/HomePage";
import { StoriesPage } from "@/pages/Stories/StoriesPage";
import { CommunityPage } from "@/pages/Community/CommunityPage";
import { CampusPage } from "@/pages/Campus/CampusPage";
import { PartnerPage } from "@/pages/Partner/PartnerPage";
import { NominatePage } from "@/pages/Nominate/NominatePage";
import { SubmitStoryPage } from "@/pages/SubmitStory/SubmitStoryPage";
import { EventsPage } from "@/pages/Events/EventsPage";
import { NotFoundPage } from "@/pages/NotFound/NotFoundPage";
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
