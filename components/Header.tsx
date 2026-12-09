"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Brand";
import { Icon } from "./Icon";
import { FOUNDED, company, navLinks, telHref } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const pathname = usePathname();
  const isHome = pathname === "/";
  // The enquiry form is on the home and contact pages; from anywhere else the button opens /contact.
  const enquireHref = isHome || pathname === "/contact" ? "#contact" : "/contact";
  const isCurrent = (href: string) => (href.startsWith("/#") ? isHome && activeId === href.slice(2) : pathname === href);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // On the home page, highlight the nav link of the section currently in view.
  useEffect(() => {
    if (!isHome) return;
    const sections = navLinks
      .filter((l) => l.href.startsWith("/#"))
      .map((l) => document.getElementById(l.href.slice(2)))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (hit) setActiveId(hit.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.25, 0.5] },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [isHome]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <>
      <div className="bg-greenband text-white/90">
        <div className="container-x flex min-h-8 items-center justify-center gap-2 text-center text-[0.72rem] font-semibold sm:min-h-9 sm:justify-between sm:text-[0.7rem]">
          <p className="flex items-center gap-2">
            <span className="hidden size-1.5 rounded-full bg-signal sm:inline-block" aria-hidden="true" />
            <span className="sm:hidden">Since {FOUNDED} · Tested &amp; verified systems</span>
            <span className="hidden sm:inline">Expert in IT trade since {FOUNDED} · Inspected, upgraded &amp; tested systems</span>
          </p>
          <p className="hidden items-center gap-5 sm:flex">
            <span className="hidden text-white/80 md:inline">Refurbished laptops, desktops, printers &amp; monitors</span>
            <a href={`mailto:${company.email}`} className="text-white hover:underline">
              {company.email}
            </a>
          </p>
        </div>
      </div>

      <header
        className={`sticky top-0 z-40 border-b border-rule bg-white/95 backdrop-blur-xl transition-shadow ${scrolled ? "shadow-soft" : ""}`}
      >
        <div className="container-x flex h-[4.25rem] items-center justify-between gap-3 lg:h-20">
          <a href="/" aria-label={`${company.name} – home`} className="shrink-0">
            <Logo priority />
          </a>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navLinks.map((l) => {
                const current = isCurrent(l.href);
                return (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      aria-current={current ? (l.href.startsWith("/#") ? "true" : "page") : undefined}
                      className={`relative inline-flex min-h-10 items-center px-3.5 text-[0.95rem] font-semibold transition after:absolute after:inset-x-3.5 after:-bottom-[1px] after:h-[3px] after:rounded-full after:transition ${
                        current ? "text-forest after:bg-accent" : "text-forest/70 after:bg-transparent hover:text-leaf"
                      }`}
                    >
                      {l.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-1 sm:gap-3">
            <a href={telHref} className="hidden items-center gap-2 font-semibold text-forest hover:text-leaf xl:inline-flex">
              <Icon name="phone" className="size-5 text-accent" />
              <span className="text-[0.95rem] font-bold">{company.phoneDisplay}</span>
            </a>
            <a href={enquireHref} className="btn-leaf hidden lg:inline-flex">
              <Icon name="phone" className="size-5" /> Enquire Now
            </a>
            <a href={enquireHref} className="btn-leaf min-h-11 px-4 text-sm lg:hidden">
              Enquire
            </a>
            <button
              type="button"
              className="-mr-1.5 grid size-11 place-items-center rounded-xl text-forest hover:bg-leaf-tile lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <Icon name={open ? "close" : "menu"} className="size-6" />
            </button>
          </div>
        </div>

        <div id="mobile-menu" hidden={!open} className="border-t border-rule bg-white lg:hidden">
          <nav aria-label="Mobile" className="container-x py-3">
            <ul className="grid gap-1">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    aria-current={!l.href.startsWith("/#") && pathname === l.href ? "page" : undefined}
                    className="flex min-h-12 items-center rounded-xl px-3 text-base font-bold text-forest hover:bg-leaf-tile hover:text-leaf aria-[current=page]:bg-leaf-tile"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={telHref}
              className="btn-leaf mt-3 w-full"
            >
              <Icon name="phone" className="size-5" /> Call {company.phoneDisplay}
            </a>
          </nav>
        </div>
      </header>
    </>
  );
}
