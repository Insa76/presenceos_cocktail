// src/demo/useTimelineEngine.ts
import { useEffect, useRef, useState } from "react";
import { DEMO_TIMELINE, DemoStep } from "./demoTimeline";

export function useTimelineEngine({
  autoplay = true,
  speed = 1,
}: {
  autoplay?: boolean;
  speed?: number;
}) {
  const [time, setTime] = useState(0);
  const [steps, setSteps] = useState<DemoStep[]>([]);
  const timerRef = useRef<number | null>(null);

  // ▶️ PLAY
  useEffect(() => {
    if (!autoplay) return;

    timerRef.current = window.setInterval(() => {
      setTime((t) => t + 1);
    }, 1000 / speed);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [autoplay, speed]);

  // ⏱️ Disparar pasos
  useEffect(() => {
    const triggered = DEMO_TIMELINE.filter(
      (step) => step.at === time
    );

    if (triggered.length > 0) {
      setSteps((prev) => [...prev, ...triggered]);
    }
  }, [time]);

  // 🔁 RESET
  const reset = () => {
    setTime(0);
    setSteps([]);
  };

  return {
    time,
    steps,
    reset,
  };
}
