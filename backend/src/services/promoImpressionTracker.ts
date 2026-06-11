import { prisma } from "../config/prisma.js";

export async function trackPromoImpressions(
  sessionId: string,
  items: {
    id: string;
    promoType?: string | null;
    name: string;
    venueId: string;
  }[]
) {
  const impressions = items
    .filter((i) => i.promoType)
    .map((item) => ({
      sessionId,
      type: "PROMO_IMPRESSION",
      metadata: {
        promoType: item.promoType,
        itemId: item.id,
        itemName: item.name,
        venueId: item.venueId,
      },
    }));

  if (impressions.length === 0) return;

  await prisma.interaction.createMany({
    data: impressions,
    skipDuplicates: true,
  });
}
