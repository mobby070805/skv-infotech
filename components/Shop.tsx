"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type FocusEvent, type KeyboardEvent, type TouchEvent } from "react";
import { categories, waHref } from "@/lib/site";
import { Icon, WhatsAppGlyph } from "./Icon";
import { Check, SectionHead } from "./sections";

const AUTOPLAY_MS = 2000;
const SWIPE_PX = 40;

/** Category showcase: a spec-sheet list of categories (tabs) beside a detail panel.
    Advances on its own every 2 s (paused while hovered, focused, touched or off-screen) and can be swiped. */
export function Shop() {
  const n = categories.length;
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState<Set<number>>(() => new Set([0, 1]));
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touching, setTouching] = useState(false);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const tablistRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const select = useCallback(
    (i: number, focus = false) => {
      setActive(i);
      // Also mark the next photo as seen so it is already loaded when we get there.
      setSeen((prev) => (prev.has(i) && prev.has((i + 1) % n) ? prev : new Set([...prev, i, (i + 1) % n])));
      if (focus) tabRefs.current[i]?.focus();
    },
    [n],
  );

  // Only auto-advance while the section is on screen.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Autoplay: restarts from zero after every change, so a manual pick also gets a full 2 s.
  const playing = inView && !hovered && !focused && !touching && !reducedMotion;
  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => select((active + 1) % n), AUTOPLAY_MS);
    return () => window.clearTimeout(t);
  }, [playing, active, n, select]);

  // Keep the active pill visible in the scrollable tab strip on phones (without scrolling the page).
  useEffect(() => {
    const strip = tablistRef.current;
    const tab = tabRefs.current[active];
    if (!strip || !tab || strip.scrollWidth <= strip.clientWidth) return;
    strip.scrollTo({
      left: tab.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }, [active, reducedMotion]);

  const onTouchStart = (e: TouchEvent) => {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
    setTouching(true);
  };
  const onTouchEnd = (e: TouchEvent) => {
    setTouching(false);
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) < SWIPE_PX || Math.abs(dx) < Math.abs(dy) * 1.2) return;
    select(dx < 0 ? (active + 1) % n : (active - 1 + n) % n);
  };

  const onBlur = (e: FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
  };

  // Pause for keyboard focus only; a tap or click on a pill should not stop the autoplay.
  const onFocus = (e: FocusEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).matches(":focus-visible")) setFocused(true);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const map: Record<string, number> = {
      ArrowDown: (active + 1) % n,
      ArrowRight: (active + 1) % n,
      ArrowUp: (active - 1 + n) % n,
      ArrowLeft: (active - 1 + n) % n,
      Home: 0,
      End: n - 1,
    };
    if (e.key in map) {
      e.preventDefault();
      select(map[e.key], true);
    }
  };

  const c = categories[active];

  return (
    <section ref={sectionRef} id="shop" aria-labelledby="shop-title" className="section bg-white">
      <div className="container-x">
        <SectionHead
          id="shop-title"
          eyebrow="What we sell"
          center
          title={<>Refurbished tech for <em>every desk</em></>}
          intro="From a single laptop to a full office setup. Choose a category to see what we stock."
        />

        <div
          className="mt-12 grid gap-5 lg:grid-cols-12 lg:gap-6"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={onFocus}
          onBlur={onBlur}
        >
          {/* category list */}
          <div className="min-w-0 lg:col-span-4 lg:self-start lg:overflow-hidden lg:rounded-2xl lg:border lg:border-rule lg:bg-white lg:shadow-soft">
            <p className="hidden items-center justify-between border-b border-rule bg-cream px-5 py-4 text-[0.95rem] font-bold text-forest lg:flex">
              Categories <span className="rounded-full bg-leaf-tile px-2.5 py-0.5 text-[0.8rem] text-accent-ink">{categories.length}</span>
            </p>
            <div
              ref={tablistRef}
              role="tablist"
              aria-label="Product categories"
              aria-orientation="vertical"
              className="swipe-tabs relative -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:gap-1 lg:overflow-visible lg:p-2"
            >
              {categories.map((cat, i) => {
                const selected = i === active;
                return (
                  <button
                    key={cat.id}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    role="tab"
                    id={`cat-tab-${cat.id}`}
                    aria-selected={selected}
                    aria-controls="cat-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => select(i)}
                    onKeyDown={onKeyDown}
                    className={`group flex min-h-11 shrink-0 items-center gap-3.5 rounded-full border px-4 text-left text-[0.95rem] font-semibold whitespace-nowrap transition lg:min-h-14 lg:w-full lg:rounded-xl lg:border-0 lg:px-4 ${
                      selected
                        ? "border-leaf bg-gradient-to-b from-[#134634] to-leaf-dark text-white shadow-btn"
                        : "border-rule bg-white text-forest hover:bg-leaf-tile hover:text-leaf"
                    }`}
                  >
                    <span className={`hidden size-8 place-items-center rounded-lg text-[0.8rem] font-bold lg:grid ${selected ? "bg-white/20 text-white" : "bg-leaf-tile text-accent-ink"}`}>{i + 1}</span>
                    <span className="font-bold lg:flex-1 lg:text-[1.02rem]">{cat.short}</span>
                    <span
                      aria-hidden="true"
                      className={`hidden lg:inline ${selected ? "text-white" : "text-forest/30 group-hover:text-leaf"}`}
                    >
                      →
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* detail panel: wide photo on top, details below */}
          <div
            id="cat-panel"
            role="tabpanel"
            aria-labelledby={`cat-tab-${c.id}`}
            aria-live={playing ? "off" : "polite"}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            onTouchCancel={() => {
              touchStart.current = null;
              setTouching(false);
            }}
            className="card min-w-0 touch-pan-y overflow-hidden select-none lg:col-span-8 lg:select-auto"
          >
            <div className="relative aspect-[16/10] sm:aspect-[16/8]">
              {categories.map((cat, i) =>
                !seen.has(i) ? null : (
                  <Image
                    key={cat.id}
                    src={cat.image}
                    alt={i === active ? cat.alt : ""}
                    aria-hidden={i !== active}
                    fill
                    sizes="(min-width: 1280px) 800px, (min-width: 1024px) 64vw, 100vw"
                    quality={88}
                    className={`object-cover transition duration-500 ${i === active ? "opacity-100" : "opacity-0"}`}
                  />
                ),
              )}
              <p className="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1 text-[0.8rem] font-bold text-forest shadow-soft">
                {String(active + 1).padStart(2, "0")} / {String(categories.length).padStart(2, "0")}
              </p>
            </div>

            {/* All four slides share one grid cell, so the card is always as tall as the longest
                one and the page below doesn't jump as the slides change. */}
            <div className="grid">
              {categories.map((cat, i) => {
                const shown = i === active;
                return (
                  <div
                    key={cat.id}
                    aria-hidden={!shown}
                    inert={!shown}
                    className={`grid gap-6 p-6 transition-opacity duration-300 [grid-area:1/1] sm:p-8 md:grid-cols-[1.4fr_1fr] md:gap-10 ${
                      shown ? "opacity-100" : "invisible opacity-0"
                    }`}
                  >
                    <div>
                      <h3 className="text-2xl font-extrabold sm:text-[1.9rem]">{cat.name}</h3>
                      <p className="mt-3 text-[0.98rem] leading-relaxed">{cat.desc}</p>
                    </div>
                    <div className="flex flex-col">
                      <ul className="grid gap-2.5">
                        {cat.points.map((p) => (
                          <li key={p} className="flex items-center gap-3 text-[0.95rem] font-semibold text-forest">
                            <span className="tick" aria-hidden="true"><Check /></span>
                            {p}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-5 border-t border-rule pt-4">
                        <p className="text-[0.85rem] font-semibold text-muted">Available brands</p>
                        <ul className="mt-2.5 flex flex-wrap gap-2">
                          {(cat.brands.length ? cat.brands : ["Ask us what's in stock"]).map((b) => (
                            <li key={b} className="rounded-full bg-leaf-tile px-3 py-1 text-[0.85rem] font-bold text-accent-ink">
                              {b}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="mt-6 flex flex-wrap gap-2.5">
                        <a href="#contact" data-enquiry={cat.enquiry} className="btn-leaf">
                          Enquire now <Icon name="arrow" className="size-5" />
                        </a>
                        <a
                          href={waHref(`Hi SKV Infotech, I'm interested in ${cat.name.toLowerCase()}.`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-outline px-4"
                          aria-label={`Ask about ${cat.name} on WhatsApp`}
                        >
                          <WhatsAppGlyph className="size-5 text-whatsapp" />
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
