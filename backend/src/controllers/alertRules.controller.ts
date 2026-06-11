import { prisma } from "../config/prisma.js";
import { Request, Response } from "express";

export async function getAlertRules(
  req: Request,
  res: Response
) {
  const { venueId } = req.params;

  const rules = await prisma.alertRule.findMany({
    where: { venueId },
  });

  res.json(rules);
}

export async function updateAlertRule(
  req: Request,
  res: Response
) {
  const { id } = req.params;
  const { enabled, config } = req.body;

  const rule = await prisma.alertRule.update({
    where: { id },
    data: { enabled, config },
  });

  res.json(rule);
}
