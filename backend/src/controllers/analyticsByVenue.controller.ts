import { Request, Response } from "express";
import { getAnalyticsByVenue } from "../services/analyticsByVenue.service.js";

export const getAnalyticsByVenueController = async (
  req: Request,
  res: Response
) => {
  try {
    const data = await getAnalyticsByVenue();

    return res.json({
      generatedAt: new Date(),
      data,
    });
  } catch (error) {
    console.error("🔥 analytics venue error", error);
    return res
      .status(500)
      .json({ error: "INTERNAL_ERROR" });
  }
};
