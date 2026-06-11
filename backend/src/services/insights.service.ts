import { prisma } from "../config/prisma.js";
import { Insight, InsightLevel } from "../types/insights.js";

export async function getInsights(from: Date) {
  const insights = [];

  const rows = await prisma.$queryRaw<
    {
      action: string;
      shown: bigint;
      executed: bigint;
    }[]
  >`
    SELECT
      cas."action"                       AS action,
      COUNT(DISTINCT cas."sessionId")    AS shown,
      COUNT(DISTINCT i."sessionId")      AS executed
    FROM "ContextActionShown" cas
    LEFT JOIN "Interaction" i
      ON i."sessionId" = cas."sessionId"
     AND i."type"::text = cas."action"   -- 🔥 FIX CLAVE
     AND i."createdAt" >= ${from}
    WHERE cas."createdAt" >= ${from}
    GROUP BY cas."action"
  `;

  for (const row of rows) {
    const shown = Number(row.shown);
    const executed = Number(row.executed);

    if (shown < 5) continue;

    const conversion = executed / shown;

    if (conversion < 0.3) {
      insights.push({
        id: "global-low-conversion",
        level: "WARNING" as InsightLevel,
        title: "Baja conversión global",
        description: `La conversión global es del ${Math.round(
          conversion * 100
        )}%.`,
        context: {
          shown,
          executed,
          conversion,
        },
      });
    }
  }

  return insights;
}

export async function getZoneInsights(from: Date) {
  const insights: Insight[] = [];

  const rows = await prisma.$queryRaw<
    {
      zoneId: string;
      zoneName: string;
      action: string;
      shown: bigint;
      executed: bigint;
    }[]
  >`
    SELECT
      z.id       AS "zoneId",
      z.name     AS "zoneName",
      cas.action AS "action",
      COUNT(DISTINCT cas."sessionId") AS shown,
      COUNT(DISTINCT i."sessionId")   AS executed
    FROM "Zone" z
    JOIN "Session" s
      ON s."zoneId" = z.id
    JOIN "ContextActionShown" cas
      ON cas."sessionId" = s.id
      AND cas."createdAt" >= ${from}
    LEFT JOIN "Interaction" i
      ON i."sessionId" = s.id
      AND i."createdAt" >= ${from}
      AND i."type"::text = cas.action
    GROUP BY z.id, z.name, cas.action
  `;

  for (const row of rows) {
    const shown = Number(row.shown);
    const executed = Number(row.executed);

    if (shown < 3) continue;

    const conversion = executed / shown;

    if (conversion < 0.3) {
      insights.push({
        id: `zone-low-conversion-${row.zoneId}-${row.action}`,
        level: "WARNING",
        title: "Baja conversión por zona",
        description: `${row.zoneName} tiene solo ${Math.round(
          conversion * 100
        )}% de conversión en ${row.action}.`,
        context: {
          zoneId: row.zoneId,
          zoneName: row.zoneName,
          action: row.action,
          shown,
          executed,
          conversion,
        },
      });
    }
  }

  return insights;
}
