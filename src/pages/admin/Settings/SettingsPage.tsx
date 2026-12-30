import { roleNames } from "@/features/admin/auth/permissions";
import NotificationPreferences from "./components/NotificationPreferences";
import { useState } from "react";
import { useAdmin } from "@/features/admin/store";
import { Heading } from "@/features/admin/components/Shared";

export default function Profile() {
    const {
        data: { profile },
        update,
    } = useAdmin();
    const [form, set] = useState(profile);
    const dirty = JSON.stringify(form) !== JSON.stringify(profile);
    return (
        <>
            <Heading title="Settings" sub="Manage your profile and preferences." />
            <form
                className="card editorFields grid max-w-[680px] gap-[18px]"
                onSubmit={(e) => {
                    e.preventDefault();
                    const next = { ...form, name: form.name.trim() };
                    set(next);
                    update({ profile: next, event: "Settings updated" });
                }}
            >
                <h2>Account</h2>
                <label>
                    Name
                    <input
                        required
                        pattern=".*\S.*"
                        value={form.name}
                        onChange={(e) => set({ ...form, name: e.target.value })}
                    />
                </label>
                <p>
                    {profile.email} · {roleNames[profile.role]}
                </p>
                <label>
                    Time zone
                    <select
                        value={form.timezone}
                        onChange={(e) => set({ ...form, timezone: e.target.value })}
                    >
                        {["UTC", ...Intl.supportedValuesOf("timeZone")].map((z) => (
                            <option key={z}>{z}</option>
                        ))}
                    </select>
                </label>
                <NotificationPreferences form={form} toggle={(key) => set({ ...form, [key]: !form[key] })} />
                <div className="line">
                    <button type="button" disabled={!dirty} onClick={() => set(profile)}>
                        Cancel
                    </button>
                    <button disabled={!dirty} className="primary">
                        {dirty ? "Save changes" : "Saved"}
                    </button>
                </div>
            </form>
        </>
    );
}
