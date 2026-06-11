import { Request, Response } from "express";
import {
  getInsights,
  getZoneInsights,
} from "../services/insights.service.js";
import { parseWindowToDate } from "../utils/timeWindow.js";

export const getInsightsHandler = async (
  req: Request,
  res: Response
) => {
  try {
    const window =
      req.query.window?.toString() ?? "15m";

    const from = parseWindowToDate(window);

    // 1️⃣ Insights globales
    const globalInsights = await getInsights(from);

    // 2️⃣ Insights por zona
    const zoneInsights = await getZoneInsights(from);

    return res.json({
      generatedAt: new Date(),
      insights: [
        ...globalInsights,
        ...zoneInsights,
      ],
    });
  } catch (err) {
    console.error("🔥 insights error", err);
    res
      .status(500)
      .json({ error: "INTERNAL_ERROR" });
  }
};
