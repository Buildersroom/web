import type { Entry } from "@/features/admin/submissions/types";
import type { ReactNode } from "react";
import { Modal, Badge } from "@/features/admin/components/Shared";
type Props = { detail: Entry; close: () => void; decline: () => void; children: ReactNode };

export default function EntryDetails({ detail, close, decline, children }: Props) {
    return (
        <Modal title={detail.name} close={close}>
            <Badge value={detail.status} />
            {detail.photo && <img alt="" src={detail.photo} />}
            {Object.entries({
                Company: detail.company,
                Country: detail.country,
                Role: detail.role,
                Website: detail.website,
                Sector: detail.sector,
                "Nominated by": detail.by,
                Email: detail.email,
                Project: detail.project,
                Journey: detail.journey,
                Story: detail.summary,
                "Private reason": detail.reason,
            }).map(
                ([key, value]) =>
                    value && (
                        <p key={key}>
                            <strong>{key}</strong>
                            <br />
                            {value}
                        </p>
                    ),
            )}
            <div className="line">
                {children}
                {["New", "Reviewing"].includes(detail.status) && (
                    <button className="danger" onClick={decline}>
                        Decline
                    </button>
                )}
            </div>
        </Modal>
    );
}
