import { Request, Response } from "express";
import {
  getAutoFeatureRule,
  upsertAutoFeatureRule,
} from "../services/ruleConfig.service.js";

export async function getRules(
  req: Request,
  res: Response
) {
  const { venueId } = req.params;

  const rule = await getAutoFeatureRule(
    venueId
  );

  return res.json({
    autoFeature:
      rule ??
      {
        isEnabled: false,
        featureThreshold: 20,
        unfeatureThreshold: 10,
      },
  });
}

export async function updateAutoFeatureRule(
  req: Request,
  res: Response
) {
  const { venueId } = req.params;
  const {
    isEnabled,
    featureThreshold,
    unfeatureThreshold,
  } = req.body;

  if (
    typeof isEnabled !== "boolean" ||
    typeof featureThreshold !== "number" ||
    typeof unfeatureThreshold !== "number"
  ) {
    return res
      .status(400)
      .json({ error: "INVALID_FIELDS" });
  }

  const rule = await upsertAutoFeatureRule(
    venueId,
    {
      isEnabled,
      featureThreshold,
      unfeatureThreshold,
    }
  );

  return res.json({ ok: true, rule });
}
