import { DemoInsight } from "../../types/demoInsights";

export function DemoInsightCard({
  insight,
}: {
  insight: DemoInsight;
}) {
  const color =
    insight.level === "WARNING"
      ? "#ff9800"
      : "#4caf50";

  return (
    <div
      style={{
        borderLeft: `4px solid ${color}`,
        background: "#fafafa",
        padding: 12,
        marginBottom: 12,
      }}
    >
      <strong>{insight.title}</strong>
      <div style={{ fontSize: 14 }}>
        {insight.description}
      </div>
    </div>
  );
}
