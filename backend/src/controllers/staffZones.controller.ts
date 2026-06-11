import { Request, Response } from "express";
import { getStaffZonesList } from "../services/staffZones.service.js";

export async function getStaffZones(
  _req: Request,
  res: Response
) {
  try {
    const zones = await getStaffZonesList();

    return res.json({
      generatedAt: new Date().toISOString(),
      count: zones.length,
      zones,
    });
  } catch (error) {
    console.error("🔥 staff zones error", error);
    return res
      .status(500)
      .json({ error: "INTERNAL_ERROR" });
  }
}
