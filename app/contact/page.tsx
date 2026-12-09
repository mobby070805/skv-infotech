import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Areas } from "@/components/Areas";
import { Contact } from "@/components/Contact";
import { Icon, WhatsAppGlyph } from "@/components/Icon";
import { PageHero, PageShell } from "@/components/Page";
import { Faq } from "@/components/sections";
import { company, telHref, waHref } from "@/lib/site";

const title = "Contact Us | SKV Infotech, Vadapalani, Chennai";
const description = `Call or WhatsApp ${company.phoneDisplay}, email ${company.email} or send an enquiry for refurbished laptops, desktops, printers and monitors. Visit us in Vadapalani, Chennai.`;

export const metadata: Metadata = pageMetadata("/contact", title, description);

export default function ContactPage() {
  return (
    <PageShell>
      <PageHero
        crumb="Contact us"
        eyebrow="Get in touch"
        title={
          <>
            Let&apos;s find the <em>right system</em> for you
          </>
        }
        intro="Call, WhatsApp or send an enquiry. Tell us the device, brand or budget you have in mind and our team will get back to you with the best options."
      >
        <div className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
          <a href={telHref} className="btn-leaf px-3 sm:px-7">
            <Icon name="phone" className="size-5" /> Call now
          </a>
          <a href={waHref()} target="_blank" rel="noopener noreferrer" className="btn-outline px-3 sm:px-7">
            <WhatsAppGlyph className="size-5 text-whatsapp" /> WhatsApp
          </a>
        </div>
      </PageHero>

      <Contact />
      <Areas />
      <Faq />
    </PageShell>
  );
}
