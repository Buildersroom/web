import type { Permission, Role } from "./types";

// Staff templates only. The demo has a single super-admin account.
const grants: Record<Role, readonly Permission[]> = {
    "super-admin": [
        "overview",
        "stories",
        "publish",
        "deleteStories",
        "submissions",
        "nominations",
        "categories",
        "comments",
        "settings",
        "activity",
    ],
    publisher: ["overview", "stories", "publish", "categories", "settings"],
    editor: ["overview", "stories", "submissions", "settings"],
    reviewer: ["overview", "submissions", "nominations", "settings"],
    moderator: ["overview", "comments", "settings"],
    analyst: ["overview", "settings"],
};

export function hasPermission(role: Role, permission: Permission) {
    return Object.hasOwn(grants, role) && grants[role].includes(permission);
}
export const roleNames: Record<Role, string> = {
    "super-admin": "Super Admin",
    publisher: "Publisher",
    editor: "Editor",
    reviewer: "Reviewer",
    moderator: "Moderator",
    analyst: "Analyst",
};
