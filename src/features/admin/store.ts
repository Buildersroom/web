import { createContext, useContext, type Dispatch } from "react";
import { stories } from "./stories/data/stories";
import { categories } from "./categories/data/categories";
import { submissions } from "./submissions/data/submissions";
import { nominations } from "./nominations/data/nominations";
import { comments } from "./comments/data/comments";
import { notifications } from "./shell/data/notifications";
import { activity } from "./overview/data/activity";
import { user } from "./auth/data/users";
import { preferences } from "./settings/data/preferences";

export const initial = {
    stories,
    categories,
    submissions,
    nominations,
    comments,
    notifications,
    activity,
    profile: { ...user, ...preferences },
};

type Data = typeof initial;
type Change = Partial<Data> & { event?: string };
export function reducer(data: Data, { event, ...changes }: Change) {
    return {
        ...data,
        ...changes,
        ...(event ? { activity: [{ text: event, date: Date.now() }, ...data.activity] } : {}),
    };
}
export const Context = createContext<{ data: Data; update: Dispatch<Change> }>(null!);
export const useAdmin = () => useContext(Context);
export const dateLabel = (date: number, timeZone: string) =>
    new Date(date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone });
