import React, { useEffect, useRef, useState } from "react";

export function useInViewOnce(threshold = 0.2) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
          }
        });
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView];
}

export default function CountUpStat({ target, suffix, active, delayMs = 0 }) {
  const numeric = parseFloat(target);
  const decimals = String(target).includes(".") ? String(target).split(".")[1].length : 0;
  const [display, setDisplay] = useState(decimals > 0 ? (0).toFixed(decimals) : "0");

  useEffect(() => {
    if (!active) return;

    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(String(target));
      return;
    }

    let rafId = null;
    const duration = 950;
    const timeoutId = setTimeout(() => {
      const start = performance.now();
      const tick = (now) => {
        const elapsed = now - start;
        const t = Math.min(1, elapsed / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const val = numeric * eased;
        setDisplay(decimals > 0 ? val.toFixed(decimals) : String(Math.round(val)));
        if (t < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          setDisplay(String(target));
        }
      };
      rafId = requestAnimationFrame(tick);
    }, delayMs);

    return () => {
      clearTimeout(timeoutId);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [active, numeric, decimals, target, delayMs]);

  return (
    <div className="font-display font-bold text-display-lg tabular-nums text-on-surface tracking-[-0.03em]">
      <span>{display}</span>
      <span className="text-ember">{suffix}</span>
    </div>
  );
}
