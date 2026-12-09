import { Logo } from "./Brand";
import { EnquiryForm } from "./EnquiryForm";
import { Icon, WhatsAppGlyph } from "./Icon";
import { categories, company, legalLinks, mailHref, mapsHref, navLinks, profiles, telHref, waHref } from "@/lib/site";

/* ── Contact ────────────────────────────────────────────────────────────── */
export function Contact() {
  const channels = [
    { label: "Call us", value: company.phoneDisplay, href: telHref, icon: <Icon name="phone" className="size-5" /> },
    { label: "WhatsApp", value: company.phoneDisplay, href: waHref(), icon: <WhatsAppGlyph className="size-5" />, external: true },
    { label: "Email", value: company.email, href: mailHref, icon: <Icon name="mail" className="size-5" /> },
    { label: "Visit", value: "Vadapalani, Chennai – 600026", href: mapsHref, icon: <Icon name="pin" className="size-5" />, external: true },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="section bg-soft relative">
      <div className="container-x relative grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="reveal min-w-0 lg:col-span-5">
          <div className="text-center lg:text-left">
            <p className="eyebrow">Contact us</p>
            <h2 id="contact-title" className="h2 mx-auto mt-5 max-w-[15ch] lg:mx-0">
              Tell us what you&apos;re <em>looking for</em>
            </h2>
          </div>
          <p className="lead mx-auto mt-4 max-w-md text-center lg:mx-0 lg:text-left">
            Share the device, brand or setup you need. Our team will reply with the best options for your budget.
          </p>

          <ul className="mt-8 grid gap-3">
            {channels.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="card card-hover group flex min-h-16 items-center gap-4 px-4 py-3"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-leaf-tile text-accent">{c.icon}</span>
                  <span className="min-w-0">
                    <span className="block text-[0.8rem] font-semibold text-muted">{c.label}</span>
                    <span className="mt-0.5 block truncate font-bold text-forest">{c.value}</span>
                  </span>
                  <Icon name="arrow" className="ml-auto size-5 shrink-0 text-forest/30 transition group-hover:translate-x-1 group-hover:text-leaf" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0 lg:col-span-7 lg:pl-6">
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}

/* ── Footer ─────────────────────────────────────────────────────────────── */
export function Footer() {
  return (
    <footer className="border-t border-rule bg-white text-muted">
      <div className="container-x grid grid-cols-2 gap-x-6 gap-y-10 py-12 sm:py-14 lg:grid-cols-[1.4fr_1fr_0.8fr_1.3fr]">
        <div className="col-span-2 lg:col-span-1">
          <Logo />
          <p className="mt-4 max-w-xs text-[0.95rem]">
            Quality refurbished laptops, desktops, printers and monitors, plus rentals, buy-back and TNPCB-compliant
            computer waste recycling.
          </p>
        </div>

        <nav aria-labelledby="ft-shop">
          <h2 id="ft-shop" className="text-[0.95rem] font-extrabold text-forest">
            Shop
          </h2>
          <ul className="mt-4 grid gap-1 text-[0.95rem]">
            {categories.map((c) => (
              <li key={c.id}>
                <a href="/#shop" className="inline-flex min-h-9 items-center hover:text-leaf">
                  {c.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="ft-links">
          <h2 id="ft-links" className="text-[0.95rem] font-extrabold text-forest">
            Quick links
          </h2>
          <ul className="mt-4 grid gap-1 text-[0.95rem]">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="inline-flex min-h-9 items-center hover:text-leaf">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col-span-2 lg:col-span-1">
          <h2 className="text-[0.95rem] font-extrabold text-forest">Contact</h2>
          <ul className="mt-4 grid gap-2 text-[0.95rem]">
            <li>
              <a href={telHref} className="inline-flex min-h-9 items-center gap-2 hover:text-leaf">
                <Icon name="phone" className="size-4 text-accent" /> {company.phoneDisplay}
              </a>
            </li>
            {company.emails.map((e) => (
              <li key={e}>
                <a href={`mailto:${e}`} className="inline-flex min-h-9 items-center gap-2 break-all hover:text-leaf">
                  <Icon name="mail" className="size-4 shrink-0 text-accent" /> {e}
                </a>
              </li>
            ))}
            <li className="flex gap-2">
              <Icon name="pin" className="mt-1 size-4 shrink-0 text-accent" />
              <span>{company.address.full}</span>
            </li>
            <li className="flex flex-wrap gap-x-4 pt-1">
              {profiles.map((p) => (
                <a key={p.label} href={p.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-9 items-center font-semibold text-forest underline underline-offset-4 hover:text-leaf">
                  {p.desc}
                </a>
              ))}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-rule bg-cream">
        <div className="container-x flex flex-col items-center gap-2 py-5 pb-24 text-center text-[0.85rem] text-muted sm:flex-row sm:justify-between sm:text-left md:pb-5">
          <p>
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          <nav aria-label="Legal">
            <ul className="flex flex-wrap justify-center gap-x-5 gap-y-1">
              {legalLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="inline-flex min-h-9 items-center font-semibold text-forest/80 hover:text-leaf">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
