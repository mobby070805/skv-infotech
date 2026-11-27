"use client";

import { useEffect, useRef, useState } from "react";

const fmt = (n: number) => n.toLocaleString("en-IN");

/** Counts up to `to` once it scrolls into view. Renders the final value on the server and without motion. */
export function CountUp({ to, suffix = "", duration = 1400 }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(to);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let done = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setValue(Math.round(to * eased));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        setValue(0);
        raf = requestAnimationFrame(tick);
        // Safety net: if animation frames are throttled (background tab), still land on the real value.
        done = window.setTimeout(() => setValue(to), duration + 300);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.clearTimeout(done);
    };
  }, [to, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      <span aria-hidden="true">
        {fmt(value)}
        {suffix}
      </span>
      <span className="sr-only">
        {fmt(to)}
        {suffix}
      </span>
    </span>
  );
}
