// src/demo/DemoMesa.tsx
import { DemoStep } from "./demoTimeline";

export function DemoMesa({
  mesa,
  steps,
}: {
  mesa: 1 | 2;
  steps: DemoStep[];
}) {
  const mesaSteps = steps.filter((s) => s.mesa === mesa);
  const lastConversion =
    [...mesaSteps]
      .reverse()
      .find((s) => s.conversion)?.conversion ?? 0;

  return (
    <div
      style={{
        flex: 1,
        padding: 16,
        borderRadius: 12,
        background: mesa === 2 ? "#0f172a" : "#111827",
        color: "white",
      }}
    >
      <h3>
        Mesa {mesa}{" "}
        {mesa === 2 ? "🚀 Con PresenceOS" : "😐 Sin PresenceOS"}
      </h3>

      <div style={{ fontSize: 32, fontWeight: 700 }}>
        {lastConversion}%
      </div>
      <div style={{ fontSize: 12, opacity: 0.6 }}>
        Conversión
      </div>

      <ul style={{ marginTop: 16 }}>
        {mesaSteps.map((s, i) => (
          <li key={i} style={{ marginBottom: 6 }}>
            {s.message ?? `👉 Acción: ${s.action}`}
          </li>
        ))}
      </ul>
    </div>
  );
}
