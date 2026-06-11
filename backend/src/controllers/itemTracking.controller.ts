import { Request, Response } from "express";
import { trackItemView } from "../services/itemTracking.service.js";

export async function trackItemViewController(
  req: Request,
  res: Response
) {
  try {
    const {
      sessionId,
      venueId,
      itemId,
      itemName,
      categoryId,
    } = req.body;

    if (
      !sessionId ||
      !venueId ||
      !itemId ||
      !itemName ||
      !categoryId
    ) {
      return res
        .status(400)
        .json({ error: "MISSING_FIELDS" });
    }

    await trackItemView({
      sessionId,
      venueId,
      itemId,
      itemName,
      categoryId,
    });

    return res.json({ ok: true });
  } catch (error) {
    console.error("🔥 item view error", error);
    return res
      .status(500)
      .json({ error: "INTERNAL_ERROR" });
  }
}
