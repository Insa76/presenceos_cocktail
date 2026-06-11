import { useEffect, useState } from "react";

export function useAnimatedNumber(
  target: number,
  duration = 800
) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let start = 0;
    const startTime = performance.now();

    function animate(time: number) {
      const progress = Math.min(
        (time - startTime) / duration,
        1
      );
      const current =
        start + (target - start) * progress;

      setValue(Math.round(current));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    }

    requestAnimationFrame(animate);
  }, [target, duration]);

  return value;
}
