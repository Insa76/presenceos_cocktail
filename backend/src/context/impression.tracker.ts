import { prisma } from "../config/prisma.js";
import { InteractionType } from "@prisma/client";

type TrackableItem = {
  tracking?: {
    impressionEvent?: string;
  };
  action?: {
    type?: InteractionType;
  };
};

/**
 * Registra automáticamente impresiones (SHOW_*)
 * usando InteractionType válido y metadata.event
 */
export async function trackImpressions(
  sessionId: string,
  items: TrackableItem[]
) {
  const records: {
    sessionId: string;
    type: InteractionType;
    metadata: {
      event: string;
    };
  }[] = [];

  for (const item of items) {
    const event = item.tracking?.impressionEvent;
    if (!event) continue;

    /**
     * 🔒 type SIEMPRE debe ser InteractionType
     * - si hay acción → usamos esa
     * - si es solo mensaje → CUSTOM
     */
    const interactionType: InteractionType =
      item.action?.type ?? InteractionType.CUSTOM;

    records.push({
      sessionId,
      type: interactionType,
      metadata: {
        event,
      },
    });
  }

  if (records.length === 0) return;

  await prisma.interaction.createMany({
    data: records,
  });
}
