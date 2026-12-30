import type { Entry } from "../../submissions/types";
export const nominations: Entry[] = [
    {
        id: "n1",
        name: "Ibrahim Ali",
        company: "MediLink",
        country: "Kenya",
        by: "Grace W.",
        email: "grace@example.com",
        summary: "Built a telehealth service used across three counties.",
        sector: "Health",
        status: "New",
        date: Date.now(),
    },
    {
        id: "n2",
        name: "David Eze",
        company: "FarmBridge",
        country: "Nigeria",
        by: "Tunde A.",
        email: "tunde@example.com",
        summary: "Practical AI for farmers with a clear impact record.",
        sector: "Agriculture",
        status: "Reviewing",
        date: Date.now() - 345600000,
    },
];
