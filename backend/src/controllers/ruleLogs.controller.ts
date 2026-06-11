import { Request, Response } from "express";
import { prisma } from "../config/prisma.js";

export async function getRuleLogs(
  req: Request,
  res: Response
) {
  const { venueId } = req.params;

  const logs =
    await prisma.ruleExecutionLog.findMany({
      where: { venueId },
      orderBy: { executedAt: "desc" },
      take: 20,
    });

  return res.json({ logs });
}
