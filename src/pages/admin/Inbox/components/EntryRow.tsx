import type { ReactNode } from "react";
import { Ellipsis } from "lucide-react";
import { Badge } from "@/features/admin/components/Shared";
import { dateLabel } from "@/features/admin/store";
import type { Entry } from "@/features/admin/submissions/types";

type Props = { entry: Entry; timezone: string; open: () => void; children: ReactNode };

export default function EntryRow({ entry: r, timezone, open, children }: Props) {
    return (
        <div className="queue">
            <button className="identity" onClick={open}>
                <i>{r.name.split(" ").map((w) => w[0])}</i>
                <div>
                    <strong>{r.name}</strong>
                    <p>
                        {r.company} · {r.country}
                        {r.by && <span className="mobile"> · nominated by {r.by}</span>}
                    </p>
                </div>
            </button>
            <p>{r.summary}</p>
            <span>{r.by || r.role}</span>
            <Badge value={r.status} />
            <span>{dateLabel(r.date, timezone)}</span>
            <div className="line">
                {children}
                <button aria-label="Details" onClick={open}>
                    <Ellipsis />
                </button>
            </div>
        </div>
    );
}
