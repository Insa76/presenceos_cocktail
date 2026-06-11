import { useEffect, useRef } from "react";

type Zone = {
  id: string;
  severity: "LOW" | "MEDIUM" | "HIGH";
};

export function useCriticalAlert(zones: Zone[]) {
  const previousHighZones = useRef<Set<string>>(
    new Set()
  );

  useEffect(() => {
    const currentHighZones = new Set(
      zones
        .filter((z) => z.severity === "HIGH")
        .map((z) => z.id)
    );

    // detectar NUEVAS mesas críticas
    const newCritical = Array.from(
      currentHighZones
    ).filter(
      (id) =>
        !previousHighZones.current.has(
          id
        )
    );

    if (newCritical.length > 0) {
      playAlertSound();
    }

    previousHighZones.current =
      currentHighZones;
  }, [zones]);
}

/* =========================
   Sonido
========================= */

function playAlertSound() {
  const audio = new Audio(
    "/sounds/critical-alert.mp3"
  );
  audio.volume = 0.8;
  audio.play().catch(() => {
    // silencio si el navegador bloquea autoplay
  });
}
