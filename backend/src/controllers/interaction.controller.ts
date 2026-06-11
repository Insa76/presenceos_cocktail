import { Request, Response } from "express";
import { prisma } from "../config/prisma.js";
import { trackClick } from "../context/click.tracker.js";
import { changeTableStatus } from "../services/tableStatus.service.js";

/**
 * Acciones que generan una transición de estado de mesa
 */
const TABLE_STATE_ACTIONS: Record<
  string,
  "ASSISTANCE" | "BILL_REQUESTED"
> = {
  CALL_WAITER: "ASSISTANCE",
  REQUEST_BILL: "BILL_REQUESTED",
};

export const createInteraction = async (
  req: Request,
  res: Response
) => {
  try {
    const { sessionId, type, metadata } = req.body;

    if (!sessionId || !type) {
      return res
        .status(400)
        .json({ error: "MISSING_FIELDS" });
    }

    // Validar sesión
    const session = await prisma.session.findUnique({
      where: { id: sessionId },
      include: {
        zone: true,
      },
    });

    if (!session) {
      return res
        .status(404)
        .json({ error: "INVALID_SESSION" });
    }

    /**
     * 📊 1. TRACKING AUTOMÁTICO (siempre, sin lógica de negocio)
     */
    await trackClick(sessionId, type);

    /**
     * 🧠 2. TRANSICIÓN DE ESTADO (solo si aplica)
     */
    const nextStatus = TABLE_STATE_ACTIONS[type];

    if (nextStatus) {
      try {
        await changeTableStatus({
          zoneId: session.zoneId,
          to: nextStatus,
        });
      } catch (error) {
        /**
         * ⚠️ Importante:
         * Si la transición es inválida,
         * NO rompemos el request.
         * El click ya fue válido.
         */
        console.warn(
          `⚠️ Invalid table transition ignored: ${type}`,
          error
        );
      }
    }

    /**
     * 🧾 3. Guardar interacción de negocio
     */
    const interaction = await prisma.interaction.create({
      data: {
        sessionId,
        type,
        metadata,
      },
    });

    return res.status(201).json({
      ok: true,
      interactionId: interaction.id,
      createdAt: interaction.createdAt,
    });
  } catch (error) {
    console.error("🔥 interaction error", error);
    return res
      .status(500)
      .json({ error: "INTERNAL_ERROR" });
  }
};
