import { prisma } from "../config/prisma.js";

/**
 * Asigna variante estable por sessionId
 */
export async function resolvePromoVariant(
  venueId: string,
  itemId: string,
  sessionId: string
) {
  const experiment =
    await prisma.promoExperiment.findFirst({
      where: {
        venueId,
        itemId,
        isActive: true,
      },
      include: {
        variants: true,
      },
    });

  if (!experiment) return null;

  // hash simple por sessionId
  const hash =
    sessionId
      .split("")
      .reduce(
        (a, c) => a + c.charCodeAt(0),
        0
      ) % 100;

  let cumulative = 0;

  for (const v of experiment.variants) {
    cumulative += v.weight;
    if (hash < cumulative) {
      return {
        promoType: v.promoType,
        promoLabel: v.promoLabel,
        experimentId: experiment.id,
        variantId: v.id,
      };
    }
  }

  return null;
}
