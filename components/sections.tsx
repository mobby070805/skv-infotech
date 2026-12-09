import Image from "next/image";
import type { ReactNode } from "react";
import { BrandLogo } from "./BrandLogo";
import { CountUp } from "./CountUp";
import { HeroSlides } from "./HeroSlides";
import { Icon, WhatsAppGlyph, type IconName } from "./Icon";
import { FOUNDED, brands, company, compare, faqs, perks, processSteps, services, stats, telHref, waHref } from "@/lib/site";

/* ── Shared pieces ──────────────────────────────────────────────────────── */
export function SectionHead({
  id,
  eyebrow,
  title,
  intro,
  center = false,
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  center?: boolean;
}) {
  // Always centred on phones and tablets; `center` keeps it centred on desktop too.
  // Without it, the heading lines up left on desktop beside a second column.
  return (
    <div className={`reveal mx-auto max-w-2xl text-center ${center ? "" : "lg:mx-0 lg:text-left"}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="h2 mt-5">
        {title}
      </h2>
      {intro && <p className={`lead mx-auto mt-4 max-w-xl ${center ? "" : "lg:mx-0"}`}>{intro}</p>}
    </div>
  );
}

/** Green line icon on a soft green tile, as in the hero feature bar. */
export function IconBadge({ icon, className = "" }: { icon: IconName; className?: string }) {
  return (
    <span aria-hidden="true" className={`grid size-14 shrink-0 place-items-center rounded-2xl bg-leaf-tile text-accent ${className}`}>
      <Icon name={icon} className="size-7 [stroke-width:1.7]" />
    </span>
  );
}

export const Check = ({ className = "size-3.5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={3.2} aria-hidden="true">
    <path d="m5 12.5 4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Tick = () => (
  <span className="tick">
    <Check />
  </span>
);

/* ── Hero ───────────────────────────────────────────────────────────────── */
const heroFeatures: { icon: IconName; title: string; sub: string }[] = [
  { icon: "badge", title: "Assured Quality", sub: "Inspected & tested" },
  { icon: "tag", title: "Best Prices", sub: "Fraction of the cost of new" },
  { icon: "recycle", title: "E-Waste Recycling", sub: "TNPCB compliant" },
  { icon: "exchange", title: "Buy-Back & Rentals", sub: "Sell old or rent systems" },
];

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="bg-hero relative isolate overflow-hidden">
      {/* soft green wave at the bottom */}
      <svg aria-hidden="true" viewBox="0 0 1440 160" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 -z-10 h-24 w-full sm:h-32">
        <path d="M0 70C240 150 520 150 760 110S1200 20 1440 60V160H0Z" fill="#f6eedf" opacity=".75" />
        <path d="M0 110C300 160 620 150 900 125S1260 95 1440 115V160H0Z" fill="#f1e6d2" opacity=".7" />
      </svg>

      <div className="container-x relative pt-10 pb-10 sm:pt-14 lg:pt-16 lg:pb-12">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="relative z-10 lg:col-span-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-leaf/15 bg-leaf-tile/90 px-4 py-2 text-[0.72rem] font-bold tracking-[0.06em] text-accent-ink uppercase shadow-sm sm:text-[0.78rem]">
              <Icon name="badge" className="size-4 text-accent" />
              Expert in IT Trade <span aria-hidden="true">·</span> Since {FOUNDED}
            </p>
            <h1
              id="hero-title"
              className="mt-6 text-[2.05rem] min-[400px]:text-[2.3rem] leading-[1.1] font-extrabold tracking-[-0.04em] sm:text-[3.3rem] lg:text-[3.15rem] xl:text-[3.6rem]"
            >
              Premium{" "}
              <span className="relative inline-block">
                Refurbished
                <svg
                  aria-hidden="true"
                  viewBox="0 0 300 12"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute -bottom-[0.06em] left-[2%] h-[0.16em] w-[96%] text-accent"
                >
                  <path d="M2 8.5C70 3.5 170 2 298 5" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                </svg>
              </span>{" "}
              <em>Laptops, Desktops</em> &amp; Printers in Chennai
            </h1>
            <p className="lead mt-6 max-w-xl text-forest/80">
              Get professionally tested, performance-verified systems from HP, Dell, Apple and more, at the best value,
              from our store in Vadapalani, Chennai.
            </p>

            <ul className="mt-7 grid max-w-xl gap-x-8 gap-y-3 text-[0.98rem] font-semibold text-forest sm:grid-cols-2">
              {["Inspected, Upgraded & Tested", "Your Choice of Brand", "Best Market Prices", "Buy-Back & Rental Options"].map(
                (t) => (
                  <li key={t} className="flex items-center gap-3">
                    <Tick />
                    {t}
                  </li>
                ),
              )}
            </ul>

            <div className="mt-9 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-4">
              <a
                href={telHref}
                aria-label={`Call ${company.phoneDisplay}`}
                className="btn-leaf min-h-14 gap-2 px-3 text-[1rem] sm:gap-2.5 sm:px-7 sm:text-[1.05rem]"
              >
                <Icon name="phone" className="size-5" />
                <span className="sm:hidden">Call Now</span>
                <span className="hidden sm:inline">Call {company.phoneDisplay}</span>
              </a>
              <a href="#shop" className="btn-outline group min-h-14 gap-2 px-3 text-[1rem] sm:gap-2.5 sm:px-7 sm:text-[1.05rem]">
                <span className="sm:hidden">Products</span>
                <span className="hidden sm:inline">Explore Products</span>
                <Icon name="arrow" className="size-5 transition group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>

          {/* right: photo card with floating badges */}
          <div className="relative mx-auto w-full max-w-xl lg:col-span-6 lg:max-w-none lg:pl-6">
            <div aria-hidden="true" className="absolute -inset-3 translate-x-3 translate-y-3 rotate-2 rounded-[2.25rem] bg-gradient-to-br from-[#f6eddd] to-[#efe2cb] sm:-inset-4" />
            <HeroSlides />

            <div className="absolute top-14 -right-3 hidden rotate-[-5deg] items-center gap-3 rounded-2xl bg-gradient-to-br from-[#fcebcc] to-signal px-4 py-3 text-forest shadow-lift sm:flex lg:-right-6">
              <Icon name="badge" className="size-7" />
              <span className="leading-tight">
                <span className="block text-xl font-extrabold tracking-[-0.02em]">Since {FOUNDED}</span>
                <span className="block text-sm font-semibold">Expert in IT trade</span>
              </span>
            </div>

            <div className="absolute -bottom-6 left-3 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-lift sm:left-6 lg:bottom-10 lg:-left-4">
              <span className="grid size-11 place-items-center rounded-full bg-leaf-tile text-accent">
                <Icon name="shield" className="size-6" />
              </span>
              <span className="leading-tight">
                <span className="block text-[1.1rem] font-extrabold text-forest">Tested &amp; Verified</span>
                <span className="mono mt-1 block text-[0.62rem] text-muted">Inspected · Upgraded · Tested</span>
              </span>
            </div>
          </div>
        </div>

        {/* feature bar */}
        <ul className="relative mt-16 grid grid-cols-2 gap-y-5 rounded-2xl border border-white bg-white/90 px-4 py-5 shadow-lift backdrop-blur sm:px-6 lg:mt-10 lg:grid-cols-4 lg:py-6">
          {heroFeatures.map((f, i) => (
            <li
              key={f.title}
              className={`flex items-start gap-2 px-3 max-sm:flex-col sm:items-center sm:gap-4 sm:px-4 lg:justify-center ${i > 0 ? "lg:border-l lg:border-rule" : ""} ${i % 2 === 1 ? "max-lg:border-l max-lg:border-rule" : ""}`}
            >
              <Icon name={f.icon} className="size-8 shrink-0 text-accent [stroke-width:1.6] sm:size-11" />
              <span className="leading-tight">
                <span className="block text-[0.95rem] font-extrabold text-forest sm:text-[1.08rem]">{f.title}</span>
                <span className="mt-1 block text-[0.8rem] sm:text-[0.92rem]">{f.sub}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── Stats ──────────────────────────────────────────────────────────────── */
export function Stats() {
  return (
    <section aria-labelledby="stats-title" className="bg-white py-12 sm:py-16">
      <div className="container-x">
        <h2 id="stats-title" className="sr-only">
          Our track record
        </h2>
        <dl className="reveal card grid grid-cols-4 divide-x divide-rule py-4 sm:py-6">
          {stats.map((s, i) => (
            <div key={s.label} className="flex items-center justify-center gap-4 px-1.5 sm:px-4">
              <IconBadge icon={(["badge", "smile", "layers", "sparkle"] as IconName[])[i]} className="max-lg:hidden" />
              <div className="flex flex-col-reverse text-center lg:text-left">
                <dt className="mt-1.5 text-[0.7rem] leading-tight font-semibold text-forest/75 sm:mt-2 sm:text-[0.88rem]">
                  {s.label}
                </dt>
                <dd className="text-[1.25rem] leading-none font-extrabold tracking-[-0.03em] text-forest sm:text-[2rem] lg:text-[2.3rem]">
                  <CountUp to={s.value} suffix={s.suffix} />
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ── Brand strip ────────────────────────────────────────────────────────── */
export function BrandStrip() {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-3 pr-3" aria-hidden={hidden || undefined}>
      {brands.map((b) => (
        <li
          key={b}
          className="grid h-16 min-w-32 place-items-center rounded-xl border border-rule bg-white px-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft sm:h-[4.5rem] sm:min-w-40 sm:px-8"
        >
          <BrandLogo name={b} scale={1.3} />
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-labelledby="brands-title" className="bg-cream py-8">
      <div className="container-x">
        <p id="brands-title" className="sr-only">
          Brands we stock
        </p>
        <div className="marquee relative overflow-hidden py-1 [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
          <div className="marquee-track flex w-max">
            {row(false)}
            {row(true)}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Perks ──────────────────────────────────────────────────────────────── */
export function Perks() {
  return (
    <section aria-labelledby="perks-title" className="section bg-soft">
      <div className="container-x">
        <SectionHead
          id="perks-title"
          eyebrow="Why shop with us"
          title={<>Shop <span className="whitespace-nowrap">worry-free</span>, <em>save more</em></>}
          intro="Smart refurbished technology with a simple process, honest prices and easy ways to pay."
          center
        />
        <ul className="cells mt-12 grid sm:grid-cols-2 lg:grid-cols-4">
          {perks.map((p, i) => (
            <li key={p.title} className="reveal flex flex-col p-6 sm:p-7" style={{ ["--d" as string]: `${i * 70}ms` }}>
              <IconBadge icon={p.icon as IconName} />
              <h3 className="mt-5 text-lg font-extrabold">{p.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed">{p.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── Process ────────────────────────────────────────────────────────────── */
export function Process() {
  const icons: IconName[] = ["search", "cpu", "check", "truck"];
  return (
    <section id="process" aria-labelledby="process-title" className="section bg-white">
      <div className="container-x">
        <SectionHead
          id="process-title"
          eyebrow="Our quality process"
          title={<>Four steps, <em>every device</em></>}
          intro="Restored, not just resold: each system goes through the same checks before it reaches you."
          center
        />
        <ol className="relative mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <span aria-hidden="true" className="absolute top-7 right-[12%] left-[12%] hidden border-t-2 border-dashed border-leaf/25 lg:block" />
          {processSteps.map((s, i) => (
            <li key={s.title} className="reveal relative text-center" style={{ ["--d" as string]: `${i * 80}ms` }}>
              <span className="relative mx-auto grid size-14 place-items-center rounded-full bg-gradient-to-b from-[#134634] to-leaf-dark text-white shadow-btn">
                <Icon name={icons[i]} className="size-6" />
                <span className="absolute -top-1 -right-1 grid size-6 place-items-center rounded-full bg-accent text-[0.72rem] font-extrabold text-white ring-2 ring-white">
                  {i + 1}
                </span>
              </span>
              <div className="card mt-5 p-6">
                <h3 className="text-lg font-extrabold">{s.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed">{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ── Refurbished vs new ─────────────────────────────────────────────────── */
export function Compare() {
  return (
    <section aria-labelledby="compare-title" className="section bg-soft">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <SectionHead
            id="compare-title"
            eyebrow="Refurbished vs new"
            title={<>Same performance. <em>Far less spend.</em></>}
            intro="Dependable, branded technology at a fraction of the cost of new, and good hardware kept in use instead of in landfill."
          />
          <div className="relative mt-8 hidden aspect-[16/10] overflow-hidden rounded-3xl shadow-soft lg:block">
            <Image
              src="/images/process-cpu.jpg"
              alt="Close-up of a processor seated on a computer motherboard"
              fill
              sizes="(min-width: 1280px) 500px, 42vw"
              quality={85}
              className="object-cover"
            />
          </div>
        </div>

        <div className="reveal lg:col-span-7">
          <div className="card overflow-hidden">
            <table className="w-full text-left">
              <caption className="sr-only">Buying new compared with SKV refurbished</caption>
              <thead>
                <tr className="bg-cream text-[0.8rem] font-bold text-forest sm:text-[0.9rem]">
                  <th scope="col" className="px-4 py-4 sm:px-6">What you get</th>
                  <th scope="col" className="px-3 py-4 text-muted sm:px-6">Buying new</th>
                  <th scope="col" className="bg-leaf px-3 py-3 sm:px-6">
                    <span className="sr-only">SKV Infotech refurbished</span>
                    <span aria-hidden="true" className="inline-flex rounded-lg bg-white px-2.5 py-1.5 shadow-sm">
                      <Image src="/brand/skv-infotech-logo.webp" alt="" width={460} height={144} sizes="110px" className="h-auto w-[84px] sm:w-[108px]" />
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="text-[0.86rem] sm:text-[0.95rem]">
                {compare.map((r) => (
                  <tr key={r.label} className="border-t border-rule align-middle">
                    <th scope="row" className="px-4 py-4 font-bold text-forest sm:px-6">
                      {r.label}
                    </th>
                    <td className="px-3 py-4 sm:px-6">{r.newItem}</td>
                    <td className="bg-leaf-tile/60 px-3 py-4 font-semibold text-forest sm:px-6">
                      <span className="flex items-center gap-2.5">
                        <Tick />
                        {r.skv}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#shop" className="btn-leaf">
              See what&apos;s in stock <Icon name="arrow" className="size-5" />
            </a>
            <a href={waHref()} target="_blank" rel="noopener noreferrer" className="btn-outline">
              <WhatsAppGlyph className="size-5 text-whatsapp" /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Services ───────────────────────────────────────────────────────────── */
export function Services() {
  const tags = [
    ["Laptops", "Desktops", "Printers", "Monitors"],
    ["Old PCs", "Laptops", "IT equipment"],
    ["Offices", "Projects", "Short-term"],
    ["E-scrap", "TNPCB policies"],
  ];
  const enquiry = [undefined, "Sell my old computers", "Computer rental", "Computer waste recycling"];
  return (
    <section id="services" aria-labelledby="services-title" className="section bg-white">
      <div className="container-x">
        <SectionHead
          id="services-title"
          eyebrow="Services"
          title={<>More than a store: a full <em>IT partner</em></>}
          intro="Computer sales, buying, rentals and responsible recycling, handled by one experienced team."
          center
        />
        <ul className="cells mt-12 grid sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <li key={s.title} className="reveal flex flex-col p-6 sm:p-7" style={{ ["--d" as string]: `${i * 70}ms` }}>
              <IconBadge icon={s.icon as IconName} />
              <h3 className="mt-5 text-lg font-extrabold">{s.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed">{s.desc}</p>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {tags[i].map((t) => (
                  <li key={t} className="rounded-full bg-cream px-2.5 py-1 text-[0.75rem] font-semibold text-accent-ink">
                    {t}
                  </li>
                ))}
              </ul>
              <a
                href="/#contact"
                data-enquiry={enquiry[i]}
                className="group mt-auto inline-flex min-h-11 items-center gap-1.5 pt-4 text-[0.95rem] font-bold text-leaf hover:text-leaf-dark"
              >
                Enquire now <Icon name="arrow" className="size-4 transition group-hover:translate-x-0.5" />
                <span className="sr-only">about {s.title.toLowerCase()}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── About ──────────────────────────────────────────────────────────────── */
export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section bg-soft">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <SectionHead
            id="about-title"
            eyebrow="About SKV Infotech"
            title={<>Giving quality technology a <em>second life</em></>}
          />
          <div className="reveal mt-6 grid gap-4 text-base leading-relaxed sm:text-[1.05rem]">
            <p>
              With the growing demand for affordable, dependable IT, SKV Infotech provides high-quality refurbished
              laptops, desktops, printers and monitors at reasonable cost. Every system is professionally tested and
              performance-verified, so individuals and businesses get reliable technology while choosing a more
              sustainable way to compute.
            </p>
            <p>
              Since {FOUNDED} we&apos;ve served clients across computer sales, buying, rentals and computer waste
              recycling. We&apos;re a family-driven, eco-friendly team, and we build long relationships by getting the
              details right and delivering on time.
            </p>
          </div>
          <p className="reveal card mt-8 border-l-4 border-l-accent p-5 text-lg leading-snug font-bold text-forest sm:text-xl">
            Simple, reliable, affordable. Have a brand in mind? We&apos;ll help you get it.
          </p>
          <ul className="reveal card mt-7 grid grid-cols-3 divide-x divide-rule py-4 sm:py-5">
            {(
              [
                { icon: "pin", title: company.locations[0], sub: "Based in Vadapalani" },
                { icon: "pin", title: company.locations[1], sub: "Second location" },
                { icon: "recycle", title: "TNPCB compliant", sub: "E-waste recycling" },
              ] as { icon: IconName; title: string; sub: string }[]
            ).map((item) => (
              <li
                key={item.title}
                className="flex min-w-0 flex-col items-center gap-2 px-2 text-center sm:gap-2.5 sm:px-4"
              >
                <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-xl bg-leaf-tile text-accent">
                  <Icon name={item.icon} className="size-5 [stroke-width:1.8]" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[0.82rem] leading-tight font-bold text-forest sm:text-[0.95rem]">{item.title}</span>
                  <span className="mt-0.5 block text-[0.72rem] leading-tight text-muted sm:text-[0.8rem]">{item.sub}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="reveal relative lg:col-span-6">
          <div className="grid grid-cols-6 gap-4">
            <div className="relative col-span-4 aspect-[4/5] overflow-hidden rounded-3xl shadow-soft">
              <Image
                src="/images/about-desk-hd.jpg"
                alt="Open laptop on a wooden desk in a bright room with plants"
                fill
                sizes="(min-width: 1024px) 720px, 125vw"
                quality={88}
                className="object-cover"
              />
            </div>
            <div className="col-span-2 flex flex-col gap-4">
              <div className="relative aspect-[3/4] overflow-hidden rounded-3xl shadow-soft">
                <Image
                  src="/images/laptop-hero-alt.jpg"
                  alt="Silver laptop on a wooden desk with small plants"
                  fill
                  sizes="(min-width: 1024px) 400px, 70vw"
                  quality={85}
                  className="object-cover"
                />
              </div>
              <div className="bg-greenband flex flex-1 flex-col justify-end rounded-3xl p-4 text-white shadow-btn sm:p-5">
                <p className="text-3xl leading-none font-extrabold tracking-[-0.03em] sm:text-4xl">10K+</p>
                <p className="mt-2 text-[0.8rem] font-semibold text-white/85 sm:text-sm">Satisfied customers</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── CTA band ───────────────────────────────────────────────────────────── */
export function CtaBand() {
  return (
    <section aria-labelledby="cta-title" className="bg-white py-16 sm:py-20">
      <div className="container-x">
        <div className="reveal bg-greenband relative isolate overflow-hidden rounded-3xl px-6 py-12 shadow-lift sm:px-12 sm:py-16 lg:px-16">
          <Image
            src="/images/cta-laptop.jpg"
            alt=""
            fill
            sizes="(min-width: 1280px) 1216px, 100vw"
            quality={80}
            className="-z-20 object-cover object-[70%_50%] opacity-40 mix-blend-luminosity"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0c3125] via-[#0c3125]/90 to-transparent" />
          <div className="mx-auto max-w-xl text-center lg:mx-0 lg:text-left">
            <p className="inline-flex rounded-full bg-white/15 px-3.5 py-1.5 text-[0.75rem] font-bold tracking-[0.07em] text-white uppercase">
              Get the right system
            </p>
            <h2 id="cta-title" className="h2 mt-4 text-white">
              Ready to upgrade for <span className="text-lime">less</span>?
            </h2>
            <p className="lead mt-4 text-white/85">Tell us what you need. We&apos;ll suggest the right system for your work and budget.</p>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:justify-center lg:justify-start">
              <a
                href={telHref}
                aria-label={`Call ${company.phoneDisplay}`}
                className="btn min-h-13 bg-white px-3 text-leaf-dark shadow-lift hover:bg-leaf-tile sm:px-7"
              >
                <Icon name="phone" className="size-5" />
                <span className="sm:hidden">Call now</span>
                <span className="hidden sm:inline">Call {company.phoneDisplay}</span>
              </a>
              <a
                href={waHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn min-h-13 bg-whatsapp px-3 text-forest shadow-lift hover:brightness-95 sm:px-7"
              >
                <WhatsAppGlyph className="size-5" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── FAQ ────────────────────────────────────────────────────────────────── */
export function Faq() {
  return (
    <section aria-labelledby="faq-title" className="section bg-white">
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHead
              id="faq-title"
              eyebrow="Common questions"
              title={<>Buying refurbished, <em>answered</em></>}
              intro="Can't find what you need? Call or WhatsApp our team and we'll help."
            />
          </div>
        </div>
        <div className="reveal grid gap-3 lg:col-span-7">
          {faqs.map((f, i) => (
            <details key={f.q} className="group card open:shadow-lift" {...(i === 0 ? { open: true } : {})}>
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[1.02rem] font-bold text-forest hover:text-leaf sm:px-6">
                {f.q}
                <span
                  aria-hidden="true"
                  className="grid size-8 shrink-0 place-items-center rounded-full bg-leaf-tile text-accent transition group-open:rotate-45 group-open:bg-leaf group-open:text-white"
                >
                  <Icon name="plus" className="size-4" />
                </span>
              </summary>
              <p className="-mt-1 max-w-2xl px-5 pb-6 text-[0.98rem] leading-relaxed sm:px-6">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
