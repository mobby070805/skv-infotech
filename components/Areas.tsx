"use client";

import { useId, useMemo, useState } from "react";
import { areas, company, mailHref, mapsHref, popularAreas, telHref } from "@/lib/site";
import { Icon } from "./Icon";
import { SectionHead } from "./sections";

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const PREVIEW = 24;

/** "Do you deliver to my area?" checker over the service areas listed on the site. */
export function Areas() {
  const [q, setQ] = useState("");
  const [showAll, setShowAll] = useState(false);
  const inputId = useId();
  const sorted = useMemo(() => [...areas].sort((a, b) => a.localeCompare(b)), []);
  const query = norm(q);

  const matches = useMemo(() => (query ? sorted.filter((a) => norm(a).includes(query)) : sorted), [query, sorted]);
  const exact = query ? sorted.find((a) => norm(a) === query) : undefined;
  const list = query || showAll ? matches : matches.slice(0, PREVIEW);

  const rows = [
    { label: "Address", value: company.address.full, href: mapsHref, external: true },
    { label: "Phone / WhatsApp", value: company.phoneDisplay, href: telHref },
    { label: "Email", value: company.email, href: mailHref },
  ];

  return (
    <section id="areas" aria-labelledby="areas-title" className="section bg-white">
      <div className="container-x">
        <SectionHead
          id="areas-title"
          eyebrow="Chennai coverage"
          title={<>One Chennai base, <em>{areas.length} localities</em> served</>}
          intro="We're based in Arumbakkam with a location in Tiruvannamalai, and we deliver across the city. Search for your area below."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-12">
          {/* office card */}
          <div className="reveal card self-start overflow-hidden lg:col-span-5">
            <div className="bg-greenband flex items-center justify-between gap-3 px-5 py-4 sm:px-6">
              <h3 className="flex items-center gap-2 text-xl font-extrabold text-white"><Icon name="pin" className="size-5" /> Chennai</h3>
              <p className="rounded-full bg-white/15 px-3 py-1 text-[0.78rem] font-semibold text-white">{company.locations.join(" · ")}</p>
            </div>
            <ul className="px-5 sm:px-6">
              {rows.map((r) => (
                <li key={r.label} className="border-b border-rule last:border-b-0">
                  <a
                    href={r.href}
                    {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-start gap-4 py-4"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block text-[0.78rem] font-semibold text-muted">{r.label}</span>
                      <span className="mt-0.5 block text-[0.98rem] font-semibold text-forest group-hover:text-leaf">{r.value}</span>
                    </span>
                    <Icon name="arrow" className="mt-4 size-4 text-forest/35 group-hover:text-leaf" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="border-t border-rule bg-cream p-5 sm:p-6">
              <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="btn-leaf w-full">
                <Icon name="pin" className="size-5" /> Get directions
                <span className="sr-only">(opens Google Maps)</span>
              </a>
            </div>
          </div>

          {/* checker */}
          <div className="reveal lg:col-span-7">
            <label htmlFor={inputId} className="text-xl font-extrabold text-forest">
              Do we deliver to your area?
            </label>
            <p className="mt-1 text-[0.95rem]">Fast, free delivery across our service areas.</p>
            <div className="relative mt-4">
              <Icon name="search" className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-forest/45" />
              <input
                id={inputId}
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Type your locality, e.g. Guindy"
                autoComplete="off"
                aria-describedby={`${inputId}-status`}
                className="h-13 w-full rounded-xl border border-rule-strong bg-white pr-4 pl-12 text-base shadow-soft text-forest outline-none transition placeholder:text-forest/40 focus:border-leaf focus:ring-3 focus:ring-leaf/15"
              />
            </div>

            {!query && (
              <p className="mt-3 flex flex-wrap items-center gap-x-1 gap-y-1 text-sm">
                <span className="mr-1 font-semibold text-muted">Popular:</span>
                {popularAreas.map((a) => (
                  <button
                    key={a}
                    type="button"
                    onClick={() => setQ(a)}
                    className="min-h-8 rounded-full bg-leaf-tile px-3 font-semibold text-accent-ink hover:bg-leaf hover:text-white"
                  >
                    {a}
                  </button>
                ))}
              </p>
            )}

            <div id={`${inputId}-status`} aria-live="polite" className="mt-3">
              {query &&
                (matches.length ? (
                  <p className="flex items-center gap-2.5 rounded-xl border border-accent/30 bg-leaf-tile px-4 py-3 font-semibold text-leaf-dark">
                    <Icon name="check" className="size-5 shrink-0" />
                    {exact
                      ? `Yes, we deliver to ${exact}.`
                      : `${matches.length} matching ${matches.length === 1 ? "area" : "areas"}. Pick yours below.`}
                  </p>
                ) : (
                  <p className="flex flex-wrap items-center gap-x-2 gap-y-1 rounded-xl border border-signal/60 bg-signal-wash px-4 py-3 text-signal-ink">
                    <Icon name="pin" className="size-5 shrink-0" />
                    Not on our list yet.
                    <a href={telHref} className="font-semibold underline underline-offset-4">
                      Call {company.phoneDisplay}
                    </a>
                    and we&apos;ll check.
                  </p>
                ))}
            </div>

            <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3" aria-label="Service areas">
              {list.map((a, i) => {
                const hit = !!exact && a === exact;
                return (
                  <li key={a} className={!query && !showAll && i >= 12 ? "max-sm:hidden" : undefined}>
                    <button
                      type="button"
                      onClick={() => setQ(a)}
                      className={`flex min-h-11 w-full items-center justify-center rounded-xl border px-2 text-center text-[0.85rem] font-semibold transition ${
                        hit
                          ? "border-leaf bg-leaf text-white"
                          : "border-rule bg-cream text-accent-ink hover:border-leaf hover:bg-leaf-tile"
                      }`}
                    >
                      {a}
                    </button>
                  </li>
                );
              })}
            </ul>
            {!query && matches.length > PREVIEW && (
              <button
                type="button"
                onClick={() => setShowAll((v) => !v)}
                className="mt-4 inline-flex min-h-11 items-center gap-1.5 font-bold text-leaf hover:text-leaf-dark"
                aria-expanded={showAll}
              >
                {showAll ? "Show fewer areas" : `Show all ${matches.length} areas`}
                <Icon name="chevron" className={`size-4 transition ${showAll ? "rotate-180" : ""}`} />
              </button>
            )}
            <p className="mt-3 text-sm text-muted">
              Not listed? Call{" "}
              <a href={telHref} className="text-leaf underline underline-offset-4">
                {company.phoneDisplay}
              </a>{" "}
              and we&apos;ll confirm.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
