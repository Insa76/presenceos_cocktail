import { prisma } from "../config/prisma.js";

export type MenuItemAnalytics = {
  itemId: string;
  itemName: string;
  views: number;
};

export async function getMostViewedItems(
  venueId: string,
  limit = 10,
  from?: Date
): Promise<MenuItemAnalytics[]> {
  const interactions =
    await prisma.interaction.findMany({
      where: {
        metadata: {
          path: ["event"],
          equals: "ITEM_VIEW",
        },
        ...(from && {
          createdAt: { gte: from },
        }),
        metadata: {
          path: ["venueId"],
          equals: venueId,
        },
      },
      select: {
        metadata: true,
      },
    });

  // Agrupar en memoria (Prisma aún no agrupa JSON bien)
  const map = new Map<
    string,
    { itemName: string; views: number }
  >();

  for (const i of interactions) {
    const meta = i.metadata as any;
    const itemId = meta.itemId;
    const itemName = meta.itemName;

    if (!itemId) continue;

    const current = map.get(itemId);

    if (current) {
      current.views += 1;
    } else {
      map.set(itemId, {
        itemName,
        views: 1,
      });
    }
  }

  return Array.from(map.entries())
    .map(([itemId, data]) => ({
      itemId,
      itemName: data.itemName,
      views: data.views,
    }))
    .sort((a, b) => b.views - a.views)
    .slice(0, limit);
}
