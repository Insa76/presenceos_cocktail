import { prisma } from "../config/prisma.js";
import { resolveAutoFeatureRule } from "./ruleResolver.service.js";

export async function simulateAutoFeatureRule(
  venueId: string
) {
  // 0️⃣ Resolver regla activa según hora
  const resolved = await resolveAutoFeatureRule(
    venueId
  );

  if (!resolved) {
    return {
      simulatedAt: new Date(),
      skipped: true,
      reason: "RULE_DISABLED",
    };
  }

  const featureThreshold =
    resolved.featureThreshold;
  const unfeatureThreshold =
    resolved.unfeatureThreshold;

  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);

  // 1️⃣ Obtener vistas del día
  const interactions =
    await prisma.interaction.findMany({
      where: {
        createdAt: {
          gte: startOfDay,
        },
        metadata: {
          path: ["event"],
          equals: "ITEM_VIEW",
        },
        metadata: {
          path: ["venueId"],
          equals: venueId,
        },
      },
      select: {
        metadata: true,
      },
    });

  // 2️⃣ Agrupar vistas por ítem
  const viewsMap = new Map<
    string,
    { views: number; name: string }
  >();

  for (const i of interactions) {
    const meta = i.metadata as any;
    const itemId = meta.itemId;
    const itemName = meta.itemName;

    if (!itemId) continue;

    const current = viewsMap.get(itemId);
    if (current) {
      current.views += 1;
    } else {
      viewsMap.set(itemId, {
        views: 1,
        name: itemName,
      });
    }
  }

  // 3️⃣ Obtener ítems del venue
  const items = await prisma.menuItem.findMany({
    where: {
      category: {
        menu: {
          venueId,
        },
      },
    },
    select: {
      id: true,
      name: true,
      isFeatured: true,
      featuredByRule: true,
    },
  });

  const toFeature: {
    itemId: string;
    name: string;
    views: number;
  }[] = [];

  const toUnfeature: {
    itemId: string;
    name: string;
    views: number;
  }[] = [];

  // 4️⃣ Simulación pura (NO escribe DB)
  for (const item of items) {
    const views =
      viewsMap.get(item.id)?.views ?? 0;

    // ⭐ Se destacaría
    if (
      views >= featureThreshold &&
      !item.isFeatured
    ) {
      toFeature.push({
        itemId: item.id,
        name: item.name,
        views,
      });
    }

    // ❌ Se quitaría destacado automático
    if (
      item.isFeatured &&
      item.featuredByRule &&
      views < unfeatureThreshold
    ) {
      toUnfeature.push({
        itemId: item.id,
        name: item.name,
        views,
      });
    }
  }

  return {
    simulatedAt: new Date(),
    source: resolved.source, // BASE_RULE | TIME_WINDOW
    thresholds: {
      featureThreshold,
      unfeatureThreshold,
    },
    toFeature,
    toUnfeature,
  };
}
