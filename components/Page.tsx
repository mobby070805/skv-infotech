import type { ReactNode } from "react";
import { Footer } from "./Contact";
import { FloatingActions } from "./FloatingActions";
import { Header } from "./Header";
import { RevealOnScroll } from "./Reveal";

/** Header, footer and floating buttons shared by every page. */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-forest px-4 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <FloatingActions />
      <RevealOnScroll />
    </>
  );
}

/** Title band at the top of inner pages: breadcrumb, eyebrow, heading and intro. */
export function PageHero({
  crumb,
  eyebrow,
  title,
  intro,
  children,
}: {
  crumb: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section aria-labelledby="page-title" className="bg-hero relative isolate overflow-hidden">
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 -z-10 h-20 w-full sm:h-28"
      >
        <path d="M0 70C240 150 520 150 760 110S1200 20 1440 60V160H0Z" fill="#f6eedf" opacity=".75" />
        <path d="M0 110C300 160 620 150 900 125S1260 95 1440 115V160H0Z" fill="#f1e6d2" opacity=".7" />
      </svg>
      <div className="container-x pt-8 pb-20 sm:pt-10 sm:pb-28 lg:pb-32">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-[0.85rem] font-semibold text-muted">
            <li>
              <a href="/" className="hover:text-leaf">
                Home
              </a>
            </li>
            <li aria-hidden="true" className="text-forest/30">
              /
            </li>
            <li aria-current="page" className="text-forest">
              {crumb}
            </li>
          </ol>
        </nav>
        <div className="mt-8 max-w-3xl">
          <p className="eyebrow">{eyebrow}</p>
          <h1
            id="page-title"
            className="mt-5 text-[2.2rem] leading-[1.08] font-extrabold tracking-[-0.04em] sm:text-[3rem] lg:text-[3.4rem]"
          >
            {title}
          </h1>
          {intro && <p className="lead mt-5 max-w-2xl text-forest/80">{intro}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}
