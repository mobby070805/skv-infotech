import type { ReactNode } from "react";
import { PageHero, PageShell } from "./Page";
import { Icon } from "./Icon";
import { LEGAL_UPDATED, company, legalLinks, mailHref, telHref } from "@/lib/site";

export type LegalSection = { id: string; title: string; body: ReactNode };

/** Layout for Terms and Privacy: title band, contents list beside the text, and a contact box. */
export function LegalPage({
  crumb,
  title,
  intro,
  sections,
}: {
  crumb: string;
  title: string;
  intro: ReactNode;
  sections: LegalSection[];
}) {
  return (
    <PageShell>
      <PageHero crumb={crumb} eyebrow="Policies" title={title} intro={intro}>
        <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-rule bg-white px-4 py-2 text-[0.85rem] font-semibold text-forest shadow-sm">
          <Icon name="clock" className="size-4 text-accent" /> Last updated: {LEGAL_UPDATED}
        </p>
      </PageHero>

      <section className="bg-white py-12 sm:py-16">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-12">
          <aside className="lg:col-span-4">
            <nav aria-labelledby="toc-title" className="card p-5 sm:p-6 lg:sticky lg:top-28">
              <h2 id="toc-title" className="text-[0.95rem] font-extrabold">
                On this page
              </h2>
              <ol className="mt-3 grid gap-0.5 text-[0.92rem]">
                {sections.map((s, i) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="flex min-h-9 items-baseline gap-2.5 py-1 hover:text-leaf">
                      <span className="w-5 shrink-0 text-[0.8rem] font-bold text-accent-ink">{i + 1}.</span>
                      <span>{s.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
              <div className="mt-5 border-t border-rule pt-4">
                <p className="text-[0.8rem] font-semibold text-muted">Other policies</p>
                <ul className="mt-2 grid gap-1 text-[0.92rem]">
                  {legalLinks
                    .filter((l) => l.label !== title)
                    .map((l) => (
                      <li key={l.href}>
                        <a href={l.href} className="inline-flex min-h-9 items-center gap-1.5 font-semibold text-forest hover:text-leaf">
                          {l.label} <Icon name="arrow" className="size-4" />
                        </a>
                      </li>
                    ))}
                </ul>
              </div>
            </nav>
          </aside>

          <article className="legal min-w-0 lg:col-span-8">
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`}>
                <h2 id={`${s.id}-h`}>
                  <span className="text-accent-ink">{i + 1}.</span> {s.title}
                </h2>
                {s.body}
              </section>
            ))}

            <div className="card mt-12 flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
              <div>
                <p className="text-lg font-extrabold text-forest">Questions about this policy?</p>
                <p className="mt-1 text-[0.95rem]">We&apos;re happy to explain anything here.</p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <a href={mailHref} className="btn-leaf px-5">
                  <Icon name="mail" className="size-5" /> Email us
                </a>
                <a href={telHref} className="btn-outline px-5">
                  <Icon name="phone" className="size-5" /> {company.phoneDisplay}
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>
    </PageShell>
  );
}
