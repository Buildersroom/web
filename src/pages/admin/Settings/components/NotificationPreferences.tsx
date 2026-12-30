import type { preferences } from "@/features/admin/settings/data/preferences";
type Alert = Exclude<keyof typeof preferences, "timezone">;
type Props = { form: typeof preferences; toggle: (key: Alert) => void };

export default function NotificationPreferences({ form, toggle }: Props) {
    return (
        <>
            <h2>Notifications</h2>
            {(["Submissions", "Nominations", "Comments"] as const).map((k) => (
                <label key={k}>
                    <input type="checkbox" checked={form[k]} onChange={() => toggle(k)} /> {k}
                </label>
            ))}
        </>
    );
}
