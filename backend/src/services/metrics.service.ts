import { prisma } from "../config/prisma.js";

export async function getConversion(
  from: Date,
  to?: Date
): Promise<{ shown: number; executed: number; rate: number }> {
  const result = await prisma.$queryRaw<
    { shown: number; executed: number }[]
  >`
    SELECT
      COUNT(DISTINCT cas."sessionId") AS shown,
      COUNT(DISTINCT i."sessionId")   AS executed
    FROM "ContextActionShown" cas
    LEFT JOIN "Interaction" i
      ON i."sessionId" = cas."sessionId"
      AND (${to ? `i."createdAt" < ${to}` : "TRUE"})
      AND i."createdAt" >= ${from}
    WHERE cas."createdAt" >= ${from}
      ${to ? `AND cas."createdAt" < ${to}` : ""}
  `;

  const shown = Number(result[0]?.shown ?? 0);
  const executed = Number(result[0]?.executed ?? 0);

  return {
    shown,
    executed,
    rate: shown > 0 ? executed / shown : 0,
  };
}
