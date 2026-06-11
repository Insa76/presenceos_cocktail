import { prisma } from "../config/prisma.js";
import { MenuItemType } from "@prisma/client";

export async function resolveAutoFeatureRuleForItem(
  venueId: string,
  itemType: MenuItemType,
  now = new Date()
) {
  const rule = await prisma.ruleConfig.findUnique({
    where: {
      venueId_type: {
        venueId,
        type: "AUTO_FEATURE_ITEM",
      },
    },
    include: {
      timeWindows: {
        where: {
          isEnabled: true,
        },
      },
    },
  });

  if (!rule || !rule.isEnabled) {
    return null;
  }

  const hour = now.getHours();

  // 1️⃣ Buscar franja que matchee hora + tipo
  const window = rule.timeWindows.find(
    (w) =>
      w.startHour <= hour &&
      hour < w.endHour &&
      w.appliesToTypes.includes(itemType)
  );

  if (window) {
    return {
      featureThreshold:
        window.featureThreshold,
      unfeatureThreshold:
        window.unfeatureThreshold,
      source: "TIME_WINDOW",
      windowId: window.id,
    };
  }

  // 2️⃣ Fallback a regla base
  return {
    featureThreshold:
      rule.featureThreshold,
    unfeatureThreshold:
      rule.unfeatureThreshold,
    source: "BASE_RULE",
  };
}
