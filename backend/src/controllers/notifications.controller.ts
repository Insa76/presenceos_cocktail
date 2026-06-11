import { Request, Response } from "express";
import { prisma } from "../config/prisma.js";

export async function getNotifications(
  req: Request,
  res: Response
) {
  const { venueId } = req.params;

  const notifications =
    await prisma.notification.findMany({
      where: { venueId },
      orderBy: { createdAt: "desc" },
      take: 20,
    });

  return res.json({ notifications });
}

export async function markAsRead(
  req: Request,
  res: Response
) {
  const { id } = req.params;

  await prisma.notification.update({
    where: { id },
    data: { isRead: true },
  });

  return res.json({ ok: true });
}
