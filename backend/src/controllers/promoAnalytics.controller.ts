import { Request, Response } from "express";
import { getPromoConversionAnalytics } from "../services/promoAnalytics.service.js";

export async function promoAnalyticsController(
  req: Request,
  res: Response
) {
  const { venueId } = req.params;

  const data =
    await getPromoConversionAnalytics(
      venueId
    );

  return res.json({
    generatedAt: new Date(),
    venueId,
    promos: data,
  });
}
