import { DemoInsight } from "../types/demoInsights";

type Input = {
  actions: { action: string }[];
  interactions: string[];
  minutes: number;
};

export function useDemoInsights({
  actions,
  interactions,
  minutes,
}: Input): DemoInsight[] {
  const insights: DemoInsight[] = [];

  const shownByAction: Record<string, number> = {};
  const executedByAction: Record<string, number> = {};

  actions.forEach((a) => {
    shownByAction[a.action] =
      (shownByAction[a.action] ?? 0) + 1;
  });

  interactions.forEach((i) => {
    executedByAction[i] =
      (executedByAction[i] ?? 0) + 1;
  });

  // 🔴 Insight 1 — Baja conversión
  Object.keys(shownByAction).forEach((action) => {
    const shown = shownByAction[action];
    const executed = executedByAction[action] ?? 0;

    if (shown >= 3 && executed / shown < 0.3) {
      insights.push({
        id: `low-conversion-${action}`,
        level: "WARNING",
        title: "Baja conversión",
        description: `La acción "${action}" se mostró ${shown} veces pero solo se ejecutó ${executed}.`,
      });
    }
  });

  // 🕒 Insight 2 — Sin interacción
  if (minutes >= 3 && interactions.length === 0) {
    insights.push({
      id: "no-interaction",
      level: "WARNING",
      title: "Sin interacción",
      description:
        "Pasaron más de 3 minutos sin acciones del usuario.",
    });
  }

  // ✅ Insight 3 — Buen engagement
  if (interactions.length >= 2) {
    insights.push({
      id: "good-engagement",
      level: "INFO",
      title: "Buen engagement",
      description:
        "El usuario está interactuando activamente.",
    });
  }

  return insights;
}
