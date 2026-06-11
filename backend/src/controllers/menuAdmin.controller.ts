import { Request, Response } from "express";
import { setItemFeatured } from "../services/menuAdmin.service.js";

export async function toggleItemFeatured(
  req: Request,
  res: Response
) {
  try {
    const { itemId } = req.params;
    const { isFeatured } = req.body;

    if (
      !itemId ||
      typeof isFeatured !== "boolean"
    ) {
      return res
        .status(400)
        .json({ error: "MISSING_FIELDS" });
    }

    const item = await setItemFeatured(
      itemId,
      isFeatured
    );

    return res.json({
      ok: true,
      itemId: item.id,
      isFeatured: item.isFeatured,
    });
  } catch (error) {
    console.error(
      "🔥 toggle featured error",
      error
    );
    return res
      .status(500)
      .json({ error: "INTERNAL_ERROR" });
  }
}
