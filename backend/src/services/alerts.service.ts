import { prisma } from "../config/prisma.js";
import { AlertLevel } from "@prisma/client";

/**
 * Tipo de alerta evaluada
 */
export type EvaluatedAlert = {
  key: string;
  level: AlertLevel;
  title: string;
  description: string;
  context?: any;
  venueId?: string | null;
};

/**
 * Umbrales
 */
const MIN_SHOWN = 5;
const LOW_CONVERSION_THRESHOLD = 0.3; // 30%
const TREND_DROP_THRESHOLD = 0.3; // 30%

/**
 * Calcula conversión en una ventana de tiempo
 */
async function getConversion(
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
      AND i."createdAt" >= ${from}
      ${to ? `AND i."createdAt" < ${to}` : ""}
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

/**
 * Obtiene ventanas consecutivas para análisis de tendencia
 */
function getTrendWindows(minutes: number) {
  const now = new Date();

  const currentFrom = new Date(
    now.getTime() - minutes * 60 * 1000
  );

  const previousTo = currentFrom;

  const previousFrom = new Date(
    previousTo.getTime() - minutes * 60 * 1000
  );

  return {
    currentFrom,
    previousFrom,
    previousTo,
  };
}

/**
 * Motor principal de evaluación de alertas
 */
export async function evaluateAlerts(
  from: Date
): Promise<EvaluatedAlert[]> {
  const alerts: EvaluatedAlert[] = [];

  /**
   * 1️⃣ ALERTA: caída de conversión global (umbral absoluto)
   */
  const global = await getConversion(from);

  if (global.shown >= MIN_SHOWN) {
    if (global.rate < LOW_CONVERSION_THRESHOLD) {
      alerts.push({
        key: "GLOBAL_CONVERSION_DROP",
        level: AlertLevel.CRITICAL,
        title: "Caída fuerte de conversión",
        description: `La conversión global cayó a ${Math.round(
          global.rate * 100
        )}%.`,
        context: {
          shown: global.shown,
          executed: global.executed,
          rate: Number((global.rate * 100).toFixed(1)),
          window: "actual",
        },
        venueId: null, // alerta global
      });
    }
  }

  /**
   * 2️⃣ ALERTA: zona sin actividad
   */
  const inactiveZones = await prisma.$queryRaw<
    { zoneId: string; zoneName: string }[]
  >`
    SELECT
      z.id as "zoneId",
      z.name as "zoneName"
    FROM "Zone" z
    LEFT JOIN "Session" s ON s."zoneId" = z.id
    LEFT JOIN "Interaction" i
      ON i."sessionId" = s.id
      AND i."createdAt" >= ${from}
    GROUP BY z.id, z.name
    HAVING COUNT(i.id) = 0
  `;

  for (const z of inactiveZones) {
    alerts.push({
      key: "GLOBAL_CONVERSION_DROP",
      level: AlertLevel.WARNING,
      title: "Zona sin actividad",
      description: `${z.zoneName} no registra interacciones en esta ventana.`,
      context: {
        zoneId: z.zoneId,
        window: "actual",
      },
      venueId: null, // luego podés resolver venue por zona
    });
  }

  /**
   * 3️⃣ ALERTA: caída de conversión por tendencia (15m vs 15m)
   */
  const { currentFrom, previousFrom, previousTo } =
    getTrendWindows(15);

  const current = await getConversion(currentFrom);
  const previous = await getConversion(
    previousFrom,
    previousTo
  );

  if (
    previous.shown >= MIN_SHOWN &&
    current.shown >= MIN_SHOWN &&
    previous.rate > 0 &&
    current.rate < previous.rate
  ) {
    const drop =
      (previous.rate - current.rate) / previous.rate;

    if (drop >= TREND_DROP_THRESHOLD) {
      alerts.push({
        key: "GLOBAL_CONVERSION_DROP",
        level: AlertLevel.CRITICAL,
        title: "Caída de conversión por tendencia",
        description: `La conversión cayó ${Math.round(
          drop * 100
        )}% respecto a la ventana anterior.`,
        context: {
          previousRate: Number(
            (previous.rate * 100).toFixed(1)
          ),
          currentRate: Number(
            (current.rate * 100).toFixed(1)
          ),
          previousShown: previous.shown,
          currentShown: current.shown,
          window: "15m vs 15m",
        },
        venueId: null, // global por ahora
      });
    }
  }

  return alerts;
}
