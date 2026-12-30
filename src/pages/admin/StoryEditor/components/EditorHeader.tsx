import { usePermissions } from "@/features/admin/auth/hooks/usePermissions";
import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import { Badge } from "@/features/admin/components/Shared";
type Props = {
    status: string;
    saved: boolean;
    dirty: boolean;
    busy: boolean;
    save: (publish: boolean) => void;
    preview: () => void;
};

export default function EditorHeader({ status, saved, dirty, busy, save, preview }: Props) {
    const can = usePermissions();
    return (
        <div className="line editorHead">
            <Link className="back" to="/admin/stories" aria-label="Back to stories">
                <ArrowLeft />
            </Link>
            <div>
                <div className="line">
                    <h1>{saved ? "Edit story" : "Create story"}</h1>
                    <Badge value={status} />
                </div>
                <p aria-live="polite">
                    {dirty ? "Unsaved changes" : saved ? "All changes saved" : "Not saved yet"}
                </p>
            </div>
            <div className="saveBar">
                <button className="actionOutline" disabled={busy} onClick={() => save(false)}>
                    Save draft
                </button>
                <button className="actionOutline" onClick={preview}>
                    Preview
                </button>
                {can("publish") && (
                    <button className="primary" disabled={busy} onClick={() => save(true)}>
                        Publish
                    </button>
                )}
            </div>
        </div>
    );
}
