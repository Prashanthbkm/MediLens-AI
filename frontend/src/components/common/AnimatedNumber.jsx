import { useEffect, useRef, useState } from "react";

/**
 * Smooth ease-out count-up for numeric KPI values.
 * Honors prefers-reduced-motion.
 */
export default function AnimatedNumber({ value = 0, duration = 650, locale = "en-IN" }) {
  const target = Number.isFinite(Number(value)) ? Number(value) : 0;
  const reducedMotion =
    typeof window !== "undefined" &&
    Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches);

  const [display, setDisplay] = useState(target);
  const prevRef = useRef(target);

  useEffect(() => {
    if (reducedMotion || typeof window === "undefined") {
      prevRef.current = target;
      return undefined;
    }

    const startValue = prevRef.current;
    const delta = target - startValue;

    if (delta === 0) {
      return undefined;
    }

    let rafId;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = startValue + delta * eased;
      setDisplay(
        Number.isInteger(target) ? Math.round(current) : Number(current.toFixed(1))
      );

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(target);
        prevRef.current = target;
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, [target, duration, reducedMotion]);

  const rendered = reducedMotion ? target : display;

  return (
    <span className="tabular-nums">
      {rendered.toLocaleString(locale)}
    </span>
  );
}
