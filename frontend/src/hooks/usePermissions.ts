type Role = "ADMIN" | "MANAGER" | "STAFF";

const CAN_MODERATE: Role[] = ["ADMIN", "MANAGER"];

export function usePermissions() {
  const role: Role = "MANAGER";

  return {
    role,
    canMute: CAN_MODERATE.includes(role),
    canViewLogs: CAN_MODERATE.includes(role),
  };
}
