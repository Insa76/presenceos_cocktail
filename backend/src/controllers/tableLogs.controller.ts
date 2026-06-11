import { Request, Response } from "express";
import { prisma } from "../config/prisma.js";

export async function getZoneStatusLogs(
  req: Request,
  res: Response
) {
  try {
    const { zoneId } = req.params;

    if (!zoneId) {
      return res
        .status(400)
        .json({ error: "MISSING_ZONE_ID" });
    }

    const logs = await prisma.tableStatusLog.findMany({
      where: { zoneId },
      orderBy: { createdAt: "desc" },
      take: 20,
    });

    return res.json({
      zoneId,
      count: logs.length,
      logs,
    });
  } catch (err) {
    console.error("❌ logs error", err);
    res.status(500).json({ error: "INTERNAL_ERROR" });
  }
}
