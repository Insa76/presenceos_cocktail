import { Request, Response } from "express";
import { getMostViewedItems } from "../services/menuAnalytics.service.js";

export async function menuAnalyticsController(
  req: Request,
  res: Response
) {
  try {
    const { venueId } = req.params;
    const { limit, from } = req.query;

    if (!venueId) {
      return res
        .status(400)
        .json({ error: "MISSING_VENUE_ID" });
    }

    const data = await getMostViewedItems(
      venueId,
      limit ? Number(limit) : 10,
      from ? new Date(from as string) : undefined
    );

    return res.json({
      generatedAt: new Date(),
      venueId,
      items: data,
    });
  } catch (error) {
    console.error(
      "🔥 menu analytics error",
      error
    );
    return res
      .status(500)
      .json({ error: "INTERNAL_ERROR" });
  }
}
