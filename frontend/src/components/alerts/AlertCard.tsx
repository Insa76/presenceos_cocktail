type Alert = {
  id: string;
  level: "INFO" | "WARNING" | "CRITICAL";
  title: string;
  description: string;
};

export function AlertCard({ alert }: { alert: Alert }) {
  const colors = {
    INFO: "#e3f2fd",
    WARNING: "#fff3e0",
    CRITICAL: "#ffebee",
  };

  return (
    <div
      style={{
        padding: 16,
        borderRadius: 8,
        background: colors[alert.level],
        marginBottom: 12,
        border:
          alert.level === "CRITICAL"
            ? "1px solid #f44336"
            : "1px solid #ddd",
      }}
    >
      <strong>{alert.title}</strong>
      <p>{alert.description}</p>
    </div>
  );
}
