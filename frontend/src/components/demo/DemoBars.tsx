type Props = {
  shown: Record<string, number>;
  executed: Record<string, number>;
};

export function DemoBars({
  shown,
  executed,
}: Props) {
  const actions = Object.keys(shown);

  return (
    <div style={{ marginTop: 32 }}>
      <h3>Acciones — Mostradas vs Ejecutadas</h3>

      {actions.map((action) => {
        const s = shown[action] ?? 0;
        const e = executed[action] ?? 0;
        const max = Math.max(s, e, 1);

        return (
          <div key={action} style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 12 }}>
              {action}
            </div>

            <div
              style={{
                display: "flex",
                gap: 4,
                height: 16,
              }}
            >
              <div
                style={{
                  width: `${(s / max) * 100}%`,
                  background: "#ddd",
                }}
                title={`Mostradas: ${s}`}
              />
              <div
                style={{
                  width: `${(e / max) * 100}%`,
                  background: "#4caf50",
                }}
                title={`Ejecutadas: ${e}`}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
