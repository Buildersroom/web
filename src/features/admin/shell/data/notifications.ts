export const notifications = [
    {
        permission: "submissions" as const,
        text: "New founder submission",
        to: "/admin/submissions/s0",
        read: false,
    },
    {
        permission: "nominations" as const,
        text: "New nomination received",
        to: "/admin/nominations/n1",
        read: false,
    },
];
