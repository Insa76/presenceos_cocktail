import { DemoInsight } from "../types/demoInsights";
import { DemoTable } from "../types/demoTable";

export function useTableComparisonInsights(
  tables: DemoTable[]
): DemoInsight[] {
  const insights: DemoInsight[] = [];

  const sorted = [...tables].sort(
    (a, b) =>
      b.interactions.length /
        Math.max(1, b.actions.length) -
      a.interactions.length /
        Math.max(1, a.actions.length)
  );

  if (sorted.length >= 2) {
    const best = sorted[0];
    const worst =
      sorted[sorted.length - 1];

    insights.push({
      id: "table-comparison",
      level: "INFO",
      title: "Diferencia entre mesas",
      description: `${best.name} tiene mejor conversión que ${worst.name}.`,
    });
  }

  return insights;
}
