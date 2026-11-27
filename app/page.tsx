import { Areas } from "@/components/Areas";
import { Contact, Footer } from "@/components/Contact";
import { FloatingActions } from "@/components/FloatingActions";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { RevealOnScroll } from "@/components/Reveal";
import { Shop } from "@/components/Shop";
import { About, BrandStrip, Compare, CtaBand, Faq, Hero, Perks, Process, Services, Stats } from "@/components/sections";

export default function HomePage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-forest px-4 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Stats />
        <BrandStrip />
        <Shop />
        <Perks />
        <Process />
        <Services />
        <Compare />
        <About />
        <CtaBand />
        <Areas />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
      <JsonLd />
      <RevealOnScroll />
    </>
  );
}
