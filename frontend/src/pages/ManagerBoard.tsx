import { useEffect, useRef, useState } from "react";

type Zone = {
  id: string;
  name: string;
  status: string;
  minutesInStatus: number;
  suggestedAction: string | null;
  severity: "LOW" | "MEDIUM" | "HIGH";
};

const POLL_INTERVAL_MS = 5_000;

export default function ManagerBoard() {
  const [zones, setZones] = useState<Zone[]>([]);
  const [loading, setLoading] = useState(true);
  const [acting, setActing] = useState(false);
  const [flash, setFlash] = useState(false);

  const intervalRef = useRef<number | null>(null);

  // IDs ya alertados (para no repetir sonido)
  const alertedRef = useRef<Set<string>>(new Set());

  // Audio (se activa tras interacción)
  const audioRef = useRef<HTMLAudioElement | null>(
    null
  );

  const fetchZones = async () => {
    try {
      const res = await fetch(
        "http://localhost:3000/staff/zones"
      );
      const data = await res.json();

      const criticalZones: Zone[] = data.zones.filter(
        (z: Zone) => z.severity === "HIGH"
      );

      // Detectar nuevas mesas críticas
      const newCritical = criticalZones.filter(
        (z) => !alertedRef.current.has(z.id)
      );

      if (newCritical.length > 0) {
        triggerAlert(newCritical);
        newCritical.forEach((z) =>
          alertedRef.current.add(z.id)
        );
      }

      // Si ya no hay críticas, limpiamos memoria
      if (criticalZones.length === 0) {
        alertedRef.current.clear();
      }

      setZones(criticalZones);
    } catch (error) {
      console.error("❌ manager fetch error", error);
    } finally {
      setLoading(false);
    }
  };

  const triggerAlert = (zones: Zone[]) => {
    // Flash visual
    setFlash(true);
    setTimeout(() => setFlash(false), 800);

    // Sonido (solo si el usuario ya interactuó)
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current
        .play()
        .catch(() => {
          /* autoplay bloqueado */
        });
    }
  };

  const startPolling = () => {
    stopPolling();
    intervalRef.current = window.setInterval(() => {
      if (!acting) fetchZones();
    }, POLL_INTERVAL_MS);
  };

  const stopPolling = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  useEffect(() => {
    fetchZones();
    startPolling();
    return () => stopPolling();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const performAction = async (
    zoneId: string,
    action: string
  ) => {
    try {
      setActing(true);
      stopPolling();

      await fetch(
        `http://localhost:3000/staff/zones/${zoneId}/action`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ action }),
        }
      );

      await fetchZones();
    } catch (error) {
      console.error("❌ manager action error", error);
    } finally {
      setActing(false);
      startPolling();
    }
  };

  if (loading) {
    return (
      <div className="p-6 text-gray-500">
        Cargando alertas…
      </div>
    );
  }

  return (
    <div
      className={`p-6 space-y-4 min-h-screen transition ${
        flash ? "bg-red-200" : "bg-red-50"
      }`}
      onClick={() => {
        // Primera interacción → habilita sonido
        if (!audioRef.current) {
          audioRef.current = new Audio(
            "/alert.mp3"
          );
        }
      }}
    >
      {/* Audio oculto */}
      <audio ref={audioRef} src="/alert.mp3" />

      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-red-700">
          Alertas Críticas
        </h1>
        <span className="text-xs text-red-500">
          Auto-refresh cada{" "}
          {POLL_INTERVAL_MS / 1000}s
        </span>
      </div>

      {zones.length === 0 ? (
        <div className="text-green-700 font-medium">
          ✅ No hay mesas críticas en este
          momento
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {zones.map((zone) => (
            <div
              key={zone.id}
              className="rounded-xl p-4 shadow flex justify-between items-center bg-red-200 border border-red-400 animate-pulse"
            >
              <div>
                <p className="text-lg font-bold text-red-800">
                  {zone.name}
                </p>
                <p className="text-sm text-red-700">
                  Estado: {zone.status}
                </p>
                <p className="text-sm text-red-600">
                  {zone.minutesInStatus} min
                  en este estado
                </p>
              </div>

              {zone.suggestedAction && (
                <button
                  disabled={acting}
                  onClick={() =>
                    performAction(
                      zone.id,
                      zone.suggestedAction
                    )
                  }
                  className={`px-4 py-2 rounded-lg text-white font-semibold ${
                    acting
                      ? "bg-red-300 cursor-not-allowed"
                      : "bg-red-700 hover:bg-red-800"
                  }`}
                >
                  {zone.suggestedAction}
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
