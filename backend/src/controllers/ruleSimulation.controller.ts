import { Request, Response } from "express";
import { simulateAutoFeatureRule } from "../services/autoFeatureSimulation.service.js";

export async function simulateRule(
  req: Request,
  res: Response
) {
  try {
    const { venueId } = req.params;
    const {
      featureThreshold,
      unfeatureThreshold,
    } = req.body;

    if (
      typeof featureThreshold !== "number" ||
      typeof unfeatureThreshold !== "number"
    ) {
      return res
        .status(400)
        .json({ error: "INVALID_FIELDS" });
    }

    const result =
      await simulateAutoFeatureRule(
        venueId,
        featureThreshold,
        unfeatureThreshold
      );

    return res.json(result);
  } catch (error) {
    console.error(
      "🔥 rule simulation error",
      error
    );
    return res
      .status(500)
      .json({ error: "INTERNAL_ERROR" });
  }
}
