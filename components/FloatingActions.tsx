"use client";

import { useEffect, useState } from "react";
import { Icon, WhatsAppGlyph } from "./Icon";
import { telHref, waHref } from "@/lib/site";

/** Round Call + WhatsApp buttons, bottom-right, shown once the hero has scrolled out of view. */
export function FloatingActions() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("home");
    // Inner pages have no hero, so the buttons show straight away.
    if (!hero) {
      setShow(true);
      return;
    }
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting), { threshold: 0 });
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  return (
    <div
      className={`fixed right-4 bottom-4 z-50 flex flex-col gap-3 transition duration-300 sm:right-6 sm:bottom-6 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
      aria-hidden={!show}
    >
      <a
        href={waHref()}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={show ? 0 : -1}
        aria-label="Chat with us on WhatsApp"
        className="grid size-14 place-items-center rounded-full bg-whatsapp text-white shadow-lift ring-4 ring-white transition hover:scale-105"
      >
        <WhatsAppGlyph className="size-7" />
      </a>
      <a
        href={telHref}
        tabIndex={show ? 0 : -1}
        aria-label="Call SKV Infotech"
        className="grid size-14 place-items-center rounded-full bg-leaf text-white shadow-lift ring-4 ring-white transition hover:scale-105"
      >
        <Icon name="phone" className="size-6" />
      </a>
    </div>
  );
}
