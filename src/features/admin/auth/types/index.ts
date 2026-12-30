export type Permission =
    | "overview"
    | "stories"
    | "publish"
    | "deleteStories"
    | "submissions"
    | "nominations"
    | "categories"
    | "comments"
    | "settings"
    | "activity";
export type Role = "super-admin" | "publisher" | "editor" | "reviewer" | "moderator" | "analyst";
export type Account = { name: string; email: string; role: Role };
