import { prisma } from "../config/prisma.js";

/**
 * Resultado de analytics por acción
 */
export type ActionAnalytics = {
  action: string;
  shown: number;
  executed: number;
  effectiveness: number; // 0 → 1
};

/**
 * Analytics global:
 * - acciones mostradas
 * - acciones ejecutadas
 * - conversión real
 */
export async function getAnalyticsOverview(
  from?: Date
): Promise<ActionAnalytics[]> {
  /**
   * 1️⃣ Acciones mostradas
   * (una vez por sesión gracias a @@unique)
   */
  const shown = await prisma.contextActionShown.groupBy({
    by: ["action"],
    where: from
      ? {
          createdAt: { gte: from },
        }
      : undefined,
    _count: {
      action: true,
    },
  });

  /**
   * 2️⃣ Acciones ejecutadas
   */
  const executed = await prisma.interaction.groupBy({
    by: ["type"],
    where: from
      ? {
          createdAt: { gte: from },
        }
      : undefined,
    _count: {
      type: true,
    },
  });

  /**
   * 3️⃣ Mapa de ejecutadas
   */
  const executedMap = new Map<string, number>();
  for (const e of executed) {
    executedMap.set(e.type, e._count.type);
  }

  /**
   * 4️⃣ Construir resultado final
   */
  return shown.map((s) => {
    const executedCount =
      executedMap.get(s.action) ?? 0;

    const shownCount = s._count.action;

    return {
      action: s.action,
      shown: shownCount,
      executed: executedCount,
      effectiveness:
        shownCount > 0
          ? Number(
              (executedCount / shownCount).toFixed(2)
            )
          : 0,
    };
  });
}
