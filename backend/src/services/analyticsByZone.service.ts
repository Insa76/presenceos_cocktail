import { prisma } from "../config/prisma.js";

/**
 * Resultado de analytics por zona
 */
export type ZoneActionAnalytics = {
  zoneId: string;
  zoneName: string;
  action: string;
  shown: number;
  executed: number;
  effectiveness: number; // 0 → 1
};

/**
 * Analytics por zona:
 * - acciones mostradas (unique por sesión)
 * - acciones ejecutadas (unique por sesión)
 */
export async function getAnalyticsByZone(
  from?: Date
): Promise<ZoneActionAnalytics[]> {
  /**
   * 1️⃣ Acciones mostradas por sesión + acción
   */
  const shown = await prisma.contextActionShown.findMany({
    where: from
      ? {
          createdAt: { gte: from },
        }
      : undefined,
    select: {
      action: true,
      sessionId: true,
      session: {
        select: {
          zone: {
            select: {
              id: true,
              name: true,
            },
          },
        },
      },
    },
  });

  /**
   * 2️⃣ Agrupar SHOWN por zona + acción (unique session)
   */
  const shownMap = new Map<
    string,
    {
      zoneId: string;
      zoneName: string;
      action: string;
      sessions: Set<string>;
    }
  >();

  for (const s of shown) {
    const zone = s.session.zone;
    if (!zone) continue;

    const key = `${zone.id}|${s.action}`;

    if (!shownMap.has(key)) {
      shownMap.set(key, {
        zoneId: zone.id,
        zoneName: zone.name,
        action: s.action,
        sessions: new Set(),
      });
    }

    shownMap.get(key)!.sessions.add(s.sessionId);
  }

  /**
   * 3️⃣ Acciones ejecutadas por sesión + zona
   */
  const executed = await prisma.interaction.findMany({
  where: from
    ? { createdAt: { gte: from } }
    : undefined,
  select: {
    type: true,
    sessionId: true,
    session: {
      select: {
        zone: {
          select: {
            id: true,
          },
        },
      },
    },
  },
});

  /**
   * 4️⃣ Agrupar EXECUTED por zona + acción (unique session)
   */
  const executedMap = new Map<
    string,
    Set<string>
  >();

  for (const e of executed) {
    const zone = e.session?.zone;
if (!zone) continue;

const key = `${zone.id}|${e.type}`;

    if (!executedMap.has(key)) {
      executedMap.set(key, new Set());
    }

    executedMap.get(key)!.add(e.sessionId);
  }

  /**
   * 5️⃣ Construir resultado final
   */
  const result: ZoneActionAnalytics[] = [];

  for (const entry of shownMap.values()) {
    const key = `${entry.zoneId}|${entry.action}`;

    const shownCount = entry.sessions.size;
    const executedCount =
      executedMap.get(key)?.size ?? 0;

    result.push({
      zoneId: entry.zoneId,
      zoneName: entry.zoneName,
      action: entry.action,
      shown: shownCount,
      executed: executedCount,
      effectiveness:
        shownCount > 0
          ? Number(
              (executedCount / shownCount).toFixed(2)
            )
          : 0,
    });
  }

  return result;
}
