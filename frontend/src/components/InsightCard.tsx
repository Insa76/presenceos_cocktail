import { Insight } from "../types/insights";

const LEVEL_STYLES = {
  INFO: {
    border: "#93c5fd",
    bg: "#eff6ff",
    icon: "ℹ️",
  },
  WARNING: {
    border: "#facc15",
    bg: "#fefce8",
    icon: "⚠️",
  },
  CRITICAL: {
    border: "#f87171",
    bg: "#fef2f2",
    icon: "🔥",
  },
};

export function InsightCard({
  insight,
}: {
  insight: Insight;
}) {
  const style = LEVEL_STYLES[insight.level];

  return (
    <div
      style={{
        border: `1px solid ${style.border}`,
        background: style.bg,
        borderRadius: 8,
        padding: 16,
        marginBottom: 12,
      }}
    >
      <div style={{ fontWeight: 600 }}>
        {style.icon} {insight.title}
      </div>

      <div style={{ marginTop: 4 }}>
        {insight.description}
      </div>
    </div>
  );
}
