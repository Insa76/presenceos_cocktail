import { useEffect, useState } from "react";

export function useDemoClock(active: boolean) {
  const [minutes, setMinutes] = useState(0);

  useEffect(() => {
    if (!active) return;

    const interval = setInterval(() => {
      setMinutes((m) => m + 1);
    }, 1000); // ⏱️ 1s = 1 minuto

    return () => clearInterval(interval);
  }, [active]);

  return minutes;
}
