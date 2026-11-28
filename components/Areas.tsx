import { areas, company, mailHref, mapsHref, profiles, telHref } from "@/lib/site";
import { Icon } from "./Icon";
import { SectionHead } from "./sections";

const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent(
  `${company.address.street}, ${company.address.locality}, ${company.address.city} ${company.address.postalCode}`,
)}&z=16&output=embed`;

/** Office details beside an embedded Google Map of the Arumbakkam address. */
export function Areas() {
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
          intro="We're based in Arumbakkam with a location in Tiruvannamalai, and we deliver across the city. Visit us or get directions below."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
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
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {profiles.map((p) => (
                  <a key={p.label} href={p.href} target="_blank" rel="noopener noreferrer" className="btn-outline px-3 text-[0.92rem]">
                    {p.label === "Google" ? <GoogleG /> : <JustdialMark />}
                    {p.desc}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* map */}
          <div className="reveal card relative min-h-[320px] overflow-hidden sm:min-h-[400px] lg:col-span-7 lg:min-h-0">
            <iframe
              src={mapEmbed}
              title={`Map showing SKV Infotech at ${company.address.full}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="absolute inset-0 size-full border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function GoogleG() {
  return (
    <svg viewBox="0 0 48 48" className="size-5 shrink-0" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.6 13.2l7.9 6.2C12.4 13.7 17.7 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.8c4.3-4 6.9-9.9 6.9-17.2z" />
      <path fill="#FBBC05" d="M10.5 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.2C.9 16.6 0 20.2 0 24s.9 7.4 2.6 10.8l7.9-6.2z" />
      <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.8c-2.1 1.4-4.8 2.2-8.5 2.2-6.3 0-11.6-4.2-13.5-9.9l-7.9 6.2C6.6 42.6 14.6 48 24 48z" />
    </svg>
  );
}

function JustdialMark() {
  return (
    <span aria-hidden="true" className="grid size-5 shrink-0 place-items-center rounded-md bg-[#0076d7] text-[0.62rem] font-extrabold text-white">
      Jd
    </span>
  );
}
