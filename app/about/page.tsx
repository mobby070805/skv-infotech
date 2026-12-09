import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero, PageShell } from "@/components/Page";
import { About, CtaBand, IconBadge, Process, SectionHead, Services, Stats } from "@/components/sections";
import type { IconName } from "@/components/Icon";
import { telHref, company } from "@/lib/site";
import { Icon } from "@/components/Icon";

const title = "About Us | SKV Infotech, Refurbished IT in Chennai";
const description =
  "In IT trade since 2013, SKV Infotech offers refurbished laptops, desktops, printers and monitors, computer buying, rentals and TNPCB-compliant e-waste recycling from Vadapalani, Chennai.";

export const metadata: Metadata = pageMetadata("/about", title, description);

const values: { icon: IconName; title: string; desc: string }[] = [
  {
    icon: "badge",
    title: "Quality you can rely on",
    desc: "Every system is inspected, upgraded where it helps and rigorously tested before it reaches you.",
  },
  {
    icon: "tag",
    title: "Honest value",
    desc: "Dependable technology at a fraction of the cost of new, at the best market prices.",
  },
  {
    icon: "recycle",
    title: "Kinder to the planet",
    desc: "Refurbishing extends the life of every device, and our e-waste recycling follows Government (TNPCB) policies.",
  },
  {
    icon: "smile",
    title: "Relationships that last",
    desc: "We're a family-driven team. We get the details right and deliver on time, so customers keep coming back.",
  },
];

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        crumb="About us"
        eyebrow="About us"
        title={
          <>
            Making quality tech <em>affordable</em> since 2013
          </>
        }
        intro="SKV Infotech gives quality laptops, desktops, printers and monitors a second life, so individuals and businesses across Chennai get reliable technology at a fair price."
      >
        <div className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
          <a href="/contact" className="btn-leaf px-3 sm:px-7">
            <span className="sm:hidden">Contact us</span>
            <span className="hidden sm:inline">Talk to our team</span>
            <Icon name="arrow" className="size-5" />
          </a>
          <a href={telHref} aria-label={`Call ${company.phoneDisplay}`} className="btn-outline px-3 sm:px-7">
            <Icon name="phone" className="size-5" />
            <span className="sm:hidden">Call now</span>
            <span className="hidden sm:inline">{company.phoneDisplay}</span>
          </a>
        </div>
      </PageHero>

      <About />
      <Stats />

      <section aria-labelledby="values-title" className="section bg-white">
        <div className="container-x">
          <SectionHead
            id="values-title"
            eyebrow="What we stand for"
            center
            title={
              <>
                Simple, reliable, <em>affordable</em>
              </>
            }
            intro="The four things we hold ourselves to on every sale, rental and pickup."
          />
          <ul className="cells mt-12 grid sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <li key={v.title} className="reveal p-6 sm:p-7" style={{ ["--d" as string]: `${i * 70}ms` }}>
                <IconBadge icon={v.icon} />
                <h3 className="mt-5 text-xl font-extrabold">{v.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed">{v.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Services />
      <Process />
      <CtaBand />
    </PageShell>
  );
}
