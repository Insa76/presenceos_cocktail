import { useEffect } from "react";

type Step = {
  delay: number;
  action: () => void;
};

export function useDemoAutoplay(
  enabled: boolean,
  steps: Step[]
) {
  useEffect(() => {
    if (!enabled) return;

    let cancelled = false;

    async function run() {
      for (const step of steps) {
        if (cancelled) return;
        await new Promise((r) =>
          setTimeout(r, step.delay)
        );
        step.action();
      }
    }

    run();

    return () => {
      cancelled = true;
    };
  }, [enabled]);
}
