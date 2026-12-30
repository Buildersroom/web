import { useAdmin } from "../../store";
import { hasPermission } from "../permissions";
import type { Permission } from "../types";

export function usePermissions() {
    const {
        data: { profile },
    } = useAdmin();
    return (permission: Permission) => hasPermission(profile.role, permission);
}
