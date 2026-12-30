import { states } from "../data/statuses";
import { useAdmin } from "@/features/admin/store";

export default function ModerationActions({
    selected,
    status,
    reset,
}: {
    selected: string[];
    status: string;
    reset: () => void;
}) {
    const {
        data: { comments },
        update,
    } = useAdmin();

    return (
        <div className="line">
            {states.map(
                (s, i) =>
                    s !== status && (
                        <button
                            className="actionOutline"
                            key={s}
                            onClick={() => {
                                if (
                                    selected.length > 1 &&
                                    !confirm("Change " + selected.length + " comments to " + s + "?")
                                )
                                    return;

                                update({
                                    comments: comments.map((c) =>
                                        selected.includes(c.id) ? { ...c, status: s } : c,
                                    ),
                                    event: selected.length + " comments · " + s,
                                });
                                reset();
                            }}
                        >
                            {["Restore", "Approve", "Hide", "Spam"][i]}
                        </button>
                    ),
            )}
        </div>
    );
}
