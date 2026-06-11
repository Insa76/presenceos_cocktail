import { useEffect, useRef, useState } from "react";
import StaffZoneCard from "../../components/StaffZoneCard";

type Zone = {
  id: string;
  name: string;
  status: string;
  minutesInStatus: number;
  severity: "LOW" | "MEDIUM" | "HIGH";
  suggestedAction: string | null;
};

const POLL_INTERVAL_MS = 10_000;

export default function StaffBoard() {
  
  const [zones, setZones] = useState<Zone[]>([]);
  const [loading, setLoading] = useState(true);
  const [acting, setActing] = useState(false);

  const intervalRef = useRef<number | null>(null);

  const fetchZones = async () => {
    try {
      const res = await fetch(
        "http://localhost:3000/staff/zones"
      );
      const data = await res.json();
      const now = Date.now();

const enriched = (data.zones ?? []).map((z: any) => {
  const minutes =
    Math.floor(
      (now - new Date(z.statusAt).getTime()) / 60000
    ) || 0;

  let severity: "LOW" | "MEDIUM" | "HIGH" = "LOW";

  if (minutes >= 10) severity = "HIGH";
  else if (minutes >= 4) severity = "MEDIUM";

  return {
    ...z,
    minutesInStatus: minutes,
    severity,
    suggestedAction:
      z.status === "PAID_UNCONFIRMED"
        ? "Confirmar pago"
        : z.status === "READY_TO_CLEAR"
        ? "Liberar mesa"
        : null,
  };
});

setZones(enriched);

    } catch (err) {
      console.error("❌ staff fetch error", err);
    } finally {
      setLoading(false);
    }
  };

  const performAction = async (zoneId: string) => {
    try {
      setActing(true);

      await fetch(
        `http://localhost:3000/zones/${zoneId}/action`,
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            action: "CONFIRM_PAYMENT",
            performedBy: "staff-demo",
          }),
        }
      );

      await fetchZones();
    } catch (err) {
      console.error(
        "❌ staff action error",
        err
      );
    } finally {
      setActing(false);
    }
  };

  useEffect(() => {
    fetchZones();

    intervalRef.current = window.setInterval(
      () => {
        if (!acting) fetchZones();
      },
      POLL_INTERVAL_MS
    );

    return () => {
      if (intervalRef.current)
        clearInterval(intervalRef.current);
    };
  }, [acting]);

  if (loading) {
    return (
      <div className="p-6 text-neutral-500">
        Cargando mesas…
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-100 p-6">
      
      <h1 className="text-2xl font-bold mb-6 ">
        👨‍🍳 Staff · Estado de mesas
      </h1>

      {zones.length === 0 ? (
        <div className="bg-white rounded-xl p-6 shadow text-neutral-600">
          No hay mesas activas
        </div>
      ) : (
        <div className="space-y-4">
          {zones.map((zone) => (
            <StaffZoneCard
              key={zone.id}
              zone={zone}
              onAction={performAction}
              disabled={acting}
            />
          ))}
        </div>
      )}
    </div>
  );
}
