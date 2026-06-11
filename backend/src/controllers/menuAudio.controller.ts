import { Request, Response } from "express";
import { prisma } from "../config/prisma.js";
import { buildMenuAudioScript } from "../services/menuAudio.service.js";

export async function getMenuAudio(
  req: Request,
  res: Response
) {
  const { venueId } = req.params;

  const menu = await prisma.menu.findFirst({
    where: { venueId },
    include: {
      categories: {
        include: {
          items: true,
        },
      },
    },
  });

  if (!menu) {
    return res.status(404).json({
      error: "MENU_NOT_FOUND",
    });
  }

  const audioScript =
    buildMenuAudioScript(menu);

  return res.json(audioScript);
}
