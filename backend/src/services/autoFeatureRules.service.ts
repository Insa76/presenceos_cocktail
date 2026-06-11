import { prisma } from "../config/prisma.js";
import { RuleType } from "@prisma/client";
import { resolveAutoFeatureRuleForItem } from "./ruleResolver.service.js";

/**
 * Ejecuta reglas automáticas de destacado
 * - Por venue
 * - Por franja horaria
 * - Por tipo de ítem
 * - Con logs y notificaciones
 */
export async function runAutoFeatureRules(
  venueId: string
) {
  // 1️⃣ Obtener ítems del venue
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
      type: true,
      isFeatured: true,
      featuredByRule: true,
    },
  });

  if (items.length === 0) {
    return { ok: true, skipped: true };
  }

  // 2️⃣ Obtener vistas del día
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);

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

  // 3️⃣ Agrupar vistas por itemId
  const viewsMap = new Map<string, number>();

  for (const i of interactions) {
    const meta = i.metadata as any;
    const itemId = meta.itemId;
    if (!itemId) continue;

    viewsMap.set(
      itemId,
      (viewsMap.get(itemId) ?? 0) + 1
    );
  }

  let activated = 0;
  let deactivated = 0;

  const details: {
    itemId: string;
    itemName: string;
    action: "FEATURED" | "UNFEATURED";
    views: number;
  }[] = [];

  // 4️⃣ Evaluar ítem por ítem
  for (const item of items) {
    const views = viewsMap.get(item.id) ?? 0;

    const resolved =
      await resolveAutoFeatureRuleForItem(
        venueId,
        item.type
      );

    if (!resolved) continue;

    const {
      featureThreshold,
      unfeatureThreshold,
    } = resolved;

    // ⭐ ACTIVAR destacado automático
    if (
      views >= featureThreshold &&
      !item.isFeatured
    ) {
      await prisma.menuItem.update({
        where: { id: item.id },
        data: {
          isFeatured: true,
          featuredByRule: true,
        },
      });

      activated++;
      details.push({
        itemId: item.id,
        itemName: item.name,
        action: "FEATURED",
        views,
      });

      continue;
    }

    // ❌ DESACTIVAR destacado automático
    if (
      item.isFeatured &&
      item.featuredByRule &&
      views < unfeatureThreshold
    ) {
      await prisma.menuItem.update({
        where: { id: item.id },
        data: {
          isFeatured: false,
          featuredByRule: false,
        },
      });

      deactivated++;
      details.push({
        itemId: item.id,
        itemName: item.name,
        action: "UNFEATURED",
        views,
      });
    }
  }

  // 5️⃣ Registrar log de ejecución
  await prisma.ruleExecutionLog.create({
    data: {
      venueId,
      ruleType: RuleType.AUTO_FEATURE_ITEM,
      activated,
      deactivated,
      details,
    },
  });

  // 6️⃣ Crear notificación si hubo cambios
  if (activated > 0 || deactivated > 0) {
    await prisma.notification.create({
      data: {
        venueId,
        type: "RULE_ACTION",
        title: "Regla automática aplicada",
        message: `El sistema destacó ${activated} ítem(s) y quitó ${deactivated} destacado(s).`,
      },
    });
  }

  return {
    ok: true,
    activated,
    deactivated,
    evaluatedItems: items.length,
  };
}
