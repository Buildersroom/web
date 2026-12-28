import { RequestForm } from "@/features/forms";
import { useSearchParams } from "react-router";
export function CommunityForm() {
    const [query] = useSearchParams();
    return (
        <RequestForm
            kind={
                ["Founder Roundtable", "Founder Clinic", "Town Hall & AMA"][
                    Number(query.get("event") ?? -1)
                ] ?? "Join the community"
            }
        />
    );
}
