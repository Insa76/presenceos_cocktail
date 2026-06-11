import { prisma } from "../config/prisma.js";

export type VariantStats = {
  experimentId: string;
  variantId: string;
  promoLabel: string;
  impressions: number;
  clicks: number;
  ctr: number;
};

export async function getABTestResults(
  venueId: string
): Promise<VariantStats[]> {
  const interactions =
    await prisma.interaction.findMany({
      where: {
        metadata: {
          path: ["venueId"],
          equals: venueId,
        },
        type: {
          in: [
            "PROMO_IMPRESSION",
            "CLICK_PROMO",
          ],
        },
      },
      select: {
        type: true,
        metadata: true,
      },
    });

  const map = new Map<string, any>();

  for (const i of interactions) {
    const m = i.metadata as any;
    if (!m.variantId) continue;

    if (!map.has(m.variantId)) {
      map.set(m.variantId, {
        experimentId: m.experimentId,
        variantId: m.variantId,
        promoLabel: m.promoLabel,
        impressions: 0,
        clicks: 0,
      });
    }

    const e = map.get(m.variantId);

    if (i.type === "PROMO_IMPRESSION")
      e.impressions++;

    if (i.type === "CLICK_PROMO")
      e.clicks++;
  }

  return Array.from(map.values()).map(
    (v) => ({
      ...v,
      ctr:
        v.impressions > 0
          ? Number(
              (
                v.clicks /
                v.impressions
              ).toFixed(3)
            )
          : 0,
    })
  );
}
