import { useEffect, useState } from "react";

interface UseCountUpOptions {
  duration?: number;
  decimals?: number;
  start?: boolean;
}

export function useCountUp(
  target: number,
  { duration = 1500, decimals = 0, start = true }: UseCountUpOptions = {},
) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) {
      return;
    }

    if (
      typeof window === "undefined" ||
      typeof requestAnimationFrame === "undefined" ||
      (typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    ) {
      setValue(target);
      return;
    }

    let frame = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      const next = target * eased;
      setValue(decimals > 0 ? Number(next.toFixed(decimals)) : Math.round(next));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, duration, decimals, start]);

  return value;
}
