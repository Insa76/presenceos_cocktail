import { AnalyticsAction } from "../types/analytics";

export function ActionBarChart({
  actions,
}: {
  actions: AnalyticsAction[];
}) {
  return (
    <div>
      {actions.map((a) => (
        <div key={a.action} style={{ marginBottom: 12 }}>
          <strong>{a.action}</strong>
          <div style={{ display: "flex", gap: 8 }}>
            <div>Shown: {a.shown}</div>
            <div>Executed: {a.executed}</div>
            <div>
              Eff: {(a.effectiveness * 100).toFixed(0)}%
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
