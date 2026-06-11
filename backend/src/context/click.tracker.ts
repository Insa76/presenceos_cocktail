import { prisma } from "../config/prisma.js";
import { InteractionType } from "@prisma/client";

/**
 * Registra automáticamente un CLICK_* válido,
 * usando un InteractionType permitido
 * y guardando el evento en metadata.
 */
export async function trackClick(
  sessionId: string,
  actionType: InteractionType
) {
  const event = `CLICK_${actionType}`;

  await prisma.interaction.create({
    data: {
      sessionId,
      /**
       * ✅ type es InteractionType (enum Prisma)
       * TS y Prisma felices
       */
      type: actionType,
      metadata: {
        event,
      },
    },
  });
}
