import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

export function MutedAlertsBadge() {
  const navigate = useNavigate();

  const { data, isLoading } = useQuery({
    queryKey: ["muted-alerts-badge"],
    queryFn: async () => {
      const res = await fetch(
        "http://localhost:3000/alerts/muted/active"
      );
      if (!res.ok) {
        return { count: 0 };
      }
      return res.json();
    },
    refetchInterval: 60_000, // 🔁 cada 1 min
  });

  if (isLoading) return null;

  const count = data?.count ?? 0;

  // 👉 No mostrar si no hay mutes activos
  if (count === 0) return null;

  return (
    <button
      onClick={() => navigate("/alerts/muted")}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 6,
        background: "#f3f4f6",
        border: "1px solid #d1d5db",
        borderRadius: 999,
        padding: "6px 12px",
        cursor: "pointer",
      }}
      title="Alertas silenciadas activas"
    >
      <span style={{ fontSize: 14 }}>🔕</span>
      <span
        style={{
          fontSize: 13,
          fontWeight: 600,
        }}
      >
        {count} silenciadas
      </span>
    </button>
  );
}
