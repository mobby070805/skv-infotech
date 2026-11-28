"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  {
    src: "/images/hero-refurbishing-laptop.jpg",
    alt: "Technician refurbishing an opened laptop, working on its internal parts",
    position: "object-[45%_50%]",
  },
  {
    src: "/images/hero-restoring-desktop.jpg",
    alt: "Technician restoring an all-in-one desktop computer with its back panel open",
    position: "object-[62%_35%]",
  },
  {
    src: "/images/hero-desk-setup.jpg",
    alt: "Refurbished laptop on a stand beside a widescreen monitor on a bright white desk",
    position: "object-[45%_60%]",
  },
];

const INTERVAL = 5000;

/** Hero banner: refurbished-device photos that crossfade. Auto-advance is off for reduced-motion users. */
export function HeroSlides() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setActive((i) => (i + 1) % slides.length), INTERVAL);
    return () => window.clearInterval(t);
  }, [paused]);

  return (
    <div
      className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-lift ring-1 ring-black/5 lg:aspect-[4/3.5]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {slides.map((s, i) => (
        <Image
          key={s.src}
          src={s.src}
          alt={i === active ? s.alt : ""}
          aria-hidden={i !== active}
          fill
          priority={i === 0}
          sizes="(min-width: 1280px) 760px, (min-width: 1024px) 60vw, (min-width: 640px) 660px, 115vw"
          quality={88}
          className={`object-cover ${s.position} transition-opacity duration-1000 motion-reduce:transition-none ${
            i === active ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/25 to-transparent" />

      <div className="absolute right-3 bottom-2 flex sm:right-5 sm:bottom-3" role="group" aria-label="Choose banner image">
        {slides.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Show image ${i + 1} of ${slides.length}`}
            aria-current={i === active ? "true" : undefined}
            className="grid size-11 place-items-center"
          >
            <span
              className={`block h-2 rounded-full shadow transition-all ${i === active ? "w-6 bg-white" : "w-2 bg-white/60 hover:bg-white/90"}`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
