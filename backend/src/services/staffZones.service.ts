import { prisma } from "../config/prisma.js";
import { TableStatus } from "@prisma/client";

/**
 * Acción sugerida según estado
 */
function getSuggestedAction(status: TableStatus) {
  switch (status) {
    case "REQUESTED_BILL":
      return "CONFIRM_PAYMENT";
    case "PAID_UNCONFIRMED":
      return "MARK_READY";
    default:
      return null;
  }
}

/**
 * Severidad visual para UI
 */
function getSeverity(status: TableStatus) {
  switch (status) {
    case "REQUESTED_BILL":
      return "HIGH";
    case "PAID_UNCONFIRMED":
      return "MEDIUM";
    default:
      return "LOW";
  }
}

export async function getStaffZonesList() {
  const zones = await prisma.zone.findMany({
    orderBy: { name: "asc" },
  });

  const now = Date.now();

  return zones.map((zone) => {
    const minutesInStatus = Math.floor(
      (now - zone.statusAt.getTime()) / 60000
    );

    return {
      id: zone.id,
      name: zone.name,
      status: zone.status,
      statusAt: zone.statusAt,
      minutesInStatus,
      suggestedAction: getSuggestedAction(zone.status),
      severity: getSeverity(zone.status),
    };
  });
}
