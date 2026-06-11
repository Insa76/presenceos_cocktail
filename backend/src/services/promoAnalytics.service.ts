import { prisma } from "../config/prisma.js";

export type PromoConversion = {
  promoType: string;
  itemId: string;
  itemName: string;
  impressions: number;
  clicks: number;
  conversionRate: number;
};

export async function getPromoConversionAnalytics(
  venueId: string
): Promise<PromoConversion[]> {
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

  const map = new Map<
    string,
    {
      promoType: string;
      itemId: string;
      itemName: string;
      impressions: number;
      clicks: number;
    }
  >();

  for (const i of interactions) {
    const meta = i.metadata as any;
    const key = `${meta.promoType}_${meta.itemId}`;

    if (!map.has(key)) {
      map.set(key, {
        promoType: meta.promoType,
        itemId: meta.itemId,
        itemName: meta.itemName,
        impressions: 0,
        clicks: 0,
      });
    }

    const entry = map.get(key)!;

    if (i.type === "PROMO_IMPRESSION") {
      entry.impressions++;
    }

    if (i.type === "CLICK_PROMO") {
      entry.clicks++;
    }
  }

  return Array.from(map.values()).map(
    (e) => ({
      ...e,
      conversionRate:
        e.impressions > 0
          ? Number(
              (
                e.clicks / e.impressions
              ).toFixed(2)
            )
          : 0,
    })
  );
}
