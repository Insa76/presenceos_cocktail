import { useEffect, useState } from "react";
import ManagerZoneCard from "../../components/ManagerZoneCard";

type Zone = {
  id: string;
  name: string;
  status: string;
  minutesInStatus: number;
  severity: "LOW" | "MEDIUM" | "HIGH";
};

export default function ManagerBoard() {
  const [zones, setZones] = useState<Zone[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchCriticalZones = async () => {
    try {
      const res = await fetch(
        "http://localhost:3000/staff/zones"
      );
      const data = await res.json();

      const critical =
        (data.zones ?? []).filter(
          (z: Zone) => z.severity === "HIGH"
        );

      setZones(critical);
    } catch (err) {
      console.error(
        "❌ manager fetch error",
        err
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCriticalZones();
    const id = setInterval(
      fetchCriticalZones,
      15_000
    );
    return () => clearInterval(id);
  }, []);

  if (loading) {
    return (
      <div className="p-6 text-neutral-500">
        Cargando estado del local…
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-100 p-6">
      <h1 className="text-2xl font-bold mb-6">
        👔 Encargado · Estado del local
      </h1>

      {zones.length === 0 ? (
        <div className="bg-white rounded-xl p-8 shadow text-center">
          <p className="text-lg font-semibold text-green-700">
            ✅ Todo está bajo control
          </p>
          <p className="text-sm text-neutral-600 mt-2">
            No hay mesas en estado crítico
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {zones.map((zone) => (
            <ManagerZoneCard
              key={zone.id}
              zone={zone}
            />
          ))}
        </div>
      )}
    </div>
  );
}
