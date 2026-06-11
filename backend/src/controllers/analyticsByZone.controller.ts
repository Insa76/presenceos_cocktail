import { Request, Response } from "express";
import { getAnalyticsByZone } from "../services/analyticsByZone.service.js";

export const getAnalyticsByZoneController = async (
  req: Request,
  res: Response
) => {
  try {
    const data = await getAnalyticsByZone();

    return res.json({
      generatedAt: new Date(),
      results: data,
    });
  } catch (error) {
    console.error("🔥 analytics by zone error", error);
    return res.status(500).json({ error: "INTERNAL_ERROR" });
  }
};
