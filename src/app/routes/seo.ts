export const pages = {
    "/": [
        "The Builders Room | Africa’s community for builders",
        "Meet African founders and emerging builders through practical cohorts, events, stories and a Pan-African community.",
        "community",
    ],
    "/communities": [
        "Community | The Builders Room",
        "Connect with founders across Africa at roundtables, clinics and community events. Discover resources for your business.",
        "community",
    ],
    "/events": [
        "Cohorts & Events | The Builders Room",
        "Explore practical founder workshops, roundtables and the next Builders Room cohort. Register your interest in upcoming sessions.",
        "roundtable",
    ],
    "/stories": [
        "TBR Stories | The Builders Room",
        "Meet the founders and innovators building across Africa, from agriculture to health technology.",
        "stories",
    ],
    "/campus": [
        "TBR Campus | The Builders Room",
        "Explore campus tours, builder sessions and learning programmes for students across Africa. Nominate your campus or become a representative.",
        "campus",
    ],
    "/partner": [
        "Partner with us | The Builders Room",
        "Sponsor a cohort, offer opportunities or bring The Builders Room to a campus. Explore partnerships supporting African builders.",
        "partner",
    ],
    "/nominate": [
        "Nominate a builder | TBR Stories",
        "Tell The Builders Room about someone building, creating or solving a problem in Africa. Nominate them for a TBR Stories feature.",
        "campus-team",
    ],
    "/submit-story": [
        "Submit your story | TBR Stories",
        "Share what you’re building in Africa and the journey behind it with the TBR Stories team.",
        "favour",
    ],
};
export type PagePath = keyof typeof pages;

export function metadata(path: string, origin: string) {
    const valid = Object.hasOwn(pages, path);
    const [title, description, image] = valid
        ? pages[path as PagePath]
        : ["Page not found | The Builders Room", "This page could not be found.", "community"];
    const url = origin + path;
    return {
        title,
        url,
        meta: {
            description,
            robots: valid ? "index,follow" : "noindex",
            "og:title": title,
            "og:description": description,
            "og:type": "website",
            "og:site_name": "The Builders Room",
            "og:url": url,
            "og:image": origin + "/images/" + image + ".png",
            "twitter:card": "summary_large_image",
            "twitter:title": title,
            "twitter:description": description,
            "twitter:image": origin + "/images/" + image + ".png",
        },
    };
}
