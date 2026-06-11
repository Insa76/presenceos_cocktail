export type StaffActionInput = {
  action: "CONFIRM_PAYMENT" | "MARK_READY" | "FORCE_FREE";
  performedBy: string; // staffId o userId
  metadata?: Record<string, any>;
};
