import { useState } from "react";
import { useAdmin } from "@/features/admin/store";

export default function CategoryForm({ old, close }: { old: string; close: () => void }) {
    const {
        data: { categories, stories },
        update,
    } = useAdmin();
    const [name, set] = useState(old);
    return (
        <form
            className="line"
            onSubmit={(e) => {
                e.preventDefault();
                const value = name.trim();
                if (!value || categories.some((c) => c !== old && c.toLowerCase() === value.toLowerCase()))
                    return alert("Choose a unique category name.");
                update({
                    categories: old ? categories.map((c) => (c === old ? value : c)) : [...categories, value],
                    stories: stories.map((s) => ({
                        ...s,
                        category: s.category === old ? value : s.category,
                        live: s.live && {
                            ...s.live,
                            category: s.live.category === old ? value : s.live.category,
                        },
                    })),
                    event: "Category saved · " + value,
                });
                set("");
                close();
            }}
        >
            <input required placeholder="Category name" value={name} onChange={(e) => set(e.target.value)} />
            <button className="primary">{old ? "Save" : "Add category"}</button>
            {old && (
                <button
                    type="button"
                    onClick={() => {
                        close();
                        set("");
                    }}
                >
                    Cancel
                </button>
            )}
        </form>
    );
}
