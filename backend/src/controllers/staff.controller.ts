import { Request, Response } from "express";
import { prisma } from "../config/prisma.js";
import { changeTableStatus } from "../services/tableStatus.service.js";
import {
  StaffActionType,
  TableActorType,
  TableStatus,
} from "@prisma/client";

/**
 * GET /staff/zones
 * Listado de mesas para el staff
 */
export const getStaffZones = async (
  req: Request,
  res: Response
) => {
  try {
    const zones = await prisma.zone.findMany({
      orderBy: [
        { status: "desc" },
        { statusAt: "asc" },
      ],
      select: {
        id: true,
        name: true,
        status: true,
        statusAt: true,
      },
    });

    const now = Date.now();

    const result = zones.map((z) => {
      const minutesInStatus = Math.floor(
        (now - new Date(z.statusAt).getTime()) /
          60000
      );

      // severidad simple (después se mejora)
      let severity: "LOW" | "MEDIUM" | "HIGH" =
        "LOW";
      if (minutesInStatus >= 10)
        severity = "HIGH";
      else if (minutesInStatus >= 5)
        severity = "MEDIUM";

      // acción sugerida simple
      let suggestedAction: string | null =
        null;
      if (z.status === "PAID_UNCONFIRMED")
        suggestedAction = "CONFIRM_PAYMENT";
      if (z.status === "READY_TO_CLEAR")
        suggestedAction = "MARK_READY";

      return {
        id: z.id,
        name: z.name,
        status: z.status,
        minutesInStatus,
        severity,
        suggestedAction,
      };
    });

    return res.json({
      zones: result,
    });
  } catch (err) {
    console.error("🔥 staff zones error", err);
    return res.status(500).json({
      error: "INTERNAL_ERROR",
    });
  }
};

/**
 * POST /staff/zones/:zoneId/action
 */
export const performZoneAction = async (
  req: Request,
  res: Response
) => {
  try {
    const { zoneId } = req.params;
    const { action, performedBy, metadata } =
      req.body;

    if (!zoneId || !action) {
      return res.status(400).json({
        error: "MISSING_FIELDS",
      });
    }

    let toStatus: TableStatus;

    switch (action as StaffActionType) {
      case "CONFIRM_PAYMENT":
        toStatus = TableStatus.PAID_UNCONFIRMED;
        break;

      case "MARK_READY":
        toStatus = TableStatus.READY_TO_CLEAR;
        break;

      case "FORCE_FREE":
        toStatus = TableStatus.FREE;
        break;

      default:
        return res.status(400).json({
          error: "INVALID_ACTION",
        });
    }

    await changeTableStatus({
      zoneId,
      to: toStatus,
      actorType: TableActorType.STAFF,
      actorId: performedBy ?? null,
      reason: `Acción staff: ${action}`,
    });

    if (performedBy) {
      const zone =
        await prisma.zone.findUnique({
          where: { id: zoneId },
          select: { venueId: true },
        });

      if (zone) {
        await prisma.staffAction.create({
          data: {
            venueId: zone.venueId,
            zoneId,
            action,
            metadata,
            performedBy,
          },
        });
      }
    }

    return res.json({
      ok: true,
      action,
      newStatus: toStatus,
    });
  } catch (err) {
    console.error("🔥 staff action error", err);
    return res.status(500).json({
      error: "INTERNAL_ERROR",
    });
  }
};

