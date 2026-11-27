"use client";

import { useEffect } from "react";

/** Arms the `.reveal` scroll animation and fades elements in as they enter the viewport. */
export function RevealOnScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    const vh = window.innerHeight;
    // Anything already on screen stays visible (no flash); only below-the-fold content animates.
    els.forEach((el) => el.getBoundingClientRect().top < vh * 0.92 && el.classList.add("is-in"));
    document.documentElement.setAttribute("data-reveal", "");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    els.filter((el) => !el.classList.contains("is-in")).forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
