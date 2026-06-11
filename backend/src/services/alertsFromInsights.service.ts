import { AlertLevel } from "@prisma/client";
import { Insight } from "../types/insights.js";

export function alertsFromInsights(
  insights: Insight[]
) {
  return insights.map((insight) => {
    let level: AlertLevel;

    switch (insight.level) {
      case "CRITICAL":
        level = AlertLevel.CRITICAL;
        break;
      case "WARNING":
        level = AlertLevel.WARNING;
        break;
      default:
        level = AlertLevel.INFO;
    }

    return {
      level, // ✅ ENUM DE PRISMA
      title: insight.title,
      description: insight.description,
      context: insight.context ?? {},
    };
  });
}
