import { useEffect, useRef } from "react";

export function useAutoRefresh(
  enabled: boolean,
  callback: () => void,
  intervalMs: number
) {
  const savedCallback = useRef(callback);

  // Mantener callback actualizado
  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    if (!enabled) return;

    const id = setInterval(() => {
      savedCallback.current();
    }, intervalMs);

    return () => clearInterval(id);
  }, [enabled, intervalMs]);
}
