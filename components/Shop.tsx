"use client";

import Image from "next/image";
import { useCallback, useRef, useState, type KeyboardEvent } from "react";
import { categories, waHref } from "@/lib/site";
import { Icon, WhatsAppGlyph } from "./Icon";
import { Check, SectionHead } from "./sections";

/** Category showcase: a spec-sheet list of categories (tabs) beside a detail panel. */
export function Shop() {
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState<Set<number>>(() => new Set([0]));
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = useCallback((i: number, focus = false) => {
    setActive(i);
    setSeen((prev) => (prev.has(i) ? prev : new Set([...prev, i])));
    if (focus) tabRefs.current[i]?.focus();
  }, []);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const n = categories.length;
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
    <section id="shop" aria-labelledby="shop-title" className="section bg-white">
      <div className="container-x">
        <SectionHead
          id="shop-title"
          eyebrow="What we sell"
          title={<>Refurbished tech for <em>every desk</em></>}
          intro="From a single laptop to a full office setup. Choose a category to see what we stock."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-12 lg:gap-6">
          {/* category list */}
          <div className="min-w-0 lg:col-span-4 lg:self-start lg:overflow-hidden lg:rounded-2xl lg:border lg:border-rule lg:bg-white lg:shadow-soft">
            <p className="hidden items-center justify-between border-b border-rule bg-cream px-5 py-4 text-[0.95rem] font-bold text-forest lg:flex">
              Categories <span className="rounded-full bg-leaf-tile px-2.5 py-0.5 text-[0.8rem] text-accent-ink">{categories.length}</span>
            </p>
            <div
              role="tablist"
              aria-label="Product categories"
              aria-orientation="vertical"
              className="swipe-tabs -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:gap-1 lg:overflow-visible lg:p-2"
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
            className="card min-w-0 overflow-hidden lg:col-span-8"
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

            <div className="grid gap-6 p-6 sm:p-8 md:grid-cols-[1.4fr_1fr] md:gap-10">
              <div>
                <h3 className="text-2xl font-extrabold sm:text-[1.9rem]">{c.name}</h3>
                <p className="mt-3 text-[0.98rem] leading-relaxed">{c.desc}</p>
              </div>
              <div className="flex flex-col">
                <ul className="grid gap-2.5">
                  {c.points.map((p) => (
                    <li key={p} className="flex items-center gap-3 text-[0.95rem] font-semibold text-forest">
                      <span className="tick" aria-hidden="true"><Check /></span>
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 border-t border-rule pt-4">
                  <p className="text-[0.85rem] font-semibold text-muted">Available brands</p>
                  <ul className="mt-2.5 flex flex-wrap gap-2">
                    {(c.brands.length ? c.brands : ["Ask us what's in stock"]).map((b) => (
                      <li key={b} className="rounded-full bg-leaf-tile px-3 py-1 text-[0.85rem] font-bold text-accent-ink">
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  <a href="#contact" data-enquiry={c.enquiry} className="btn-leaf">
                    Enquire now <Icon name="arrow" className="size-5" />
                  </a>
                  <a
                    href={waHref(`Hi SKV Infotech, I'm interested in ${c.name.toLowerCase()}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline px-4"
                    aria-label={`Ask about ${c.name} on WhatsApp`}
                  >
                    <WhatsAppGlyph className="size-5 text-whatsapp" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
