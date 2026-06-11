import { Request, Response } from "express";
import { prisma } from "../config/prisma.js";
import crypto from "crypto";

export const handleTouch = async (
  req: Request,
  res: Response
) => {
  try {
    const { code } = req.params;

    if (!code) {
      return res
        .status(400)
        .json({ error: "MISSING_CODE" });
    }

    // 1️⃣ Resolver Touchpoint + contexto completo
    const touchpoint =
      await prisma.touchpoint.findUnique({
        where: { code },
        include: {
          zone: {
            include: {
              venue: true,
            },
          },
        },
      });

    if (!touchpoint) {
      return res
        .status(404)
        .json({ error: "INVALID_TOUCHPOINT" });
    }

    // 2️⃣ Device fingerprint (liviano)
    const deviceId =
      req.headers["x-device-id"]?.toString() ??
      crypto.randomUUID();

    const anonymousId = crypto.randomUUID();

    // 3️⃣ Buscar última sesión previa de este device
    const lastSession =
      await prisma.session.findFirst({
        where: { deviceId },
        orderBy: { startedAt: "desc" },
        select: { id: true },
      });

    const isReturning = Boolean(lastSession);

    // 4️⃣ Crear nueva sesión (SIEMPRE)
    const session = await prisma.session.create({
      data: {
        deviceId,
        anonymousId,
        status: "ACTIVE",
        zoneId: touchpoint.zoneId,
        touchpointId: touchpoint.id,
        isReturning,
        previousSessionId: lastSession?.id,
      },
    });

    // 5️⃣ Respuesta estable
    return res.json({
      sessionId: session.id,
      returning: isReturning,
      venue: {
        id: touchpoint.zone.venue.id,
        name: touchpoint.zone.venue.name,
      },
      zone: {
        id: touchpoint.zone.id,
        name: touchpoint.zone.name,
      },
      touchpoint: {
        id: touchpoint.id,
        code: touchpoint.code,
        type: touchpoint.type,
      },
      context: {
        startedAt: session.startedAt,
        anonymous: true,
      },
    });
  } catch (error) {
    console.error("🔥 touch error", error);
    return res
      .status(500)
      .json({ error: "INTERNAL_ERROR" });
  }
};
