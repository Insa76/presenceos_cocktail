import { Request, Response } from "express";
import { getAnalyticsOverview } from "../services/analytics.service.js";

export const analyticsOverviewController = async (
  req: Request,
  res: Response
) => {
  try {
    const data = await getAnalyticsOverview();

    return res.json({
      generatedAt: new Date().toISOString(),
      actions: data,
    });
  } catch (error) {
    console.error("🔥 analytics error", error);
    return res.status(500).json({
      error: "INTERNAL_ERROR",
    });
  }
};
