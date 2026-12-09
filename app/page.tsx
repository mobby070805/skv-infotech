import { Areas } from "@/components/Areas";
import { Contact } from "@/components/Contact";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/Page";
import { Shop } from "@/components/Shop";
import { About, BrandStrip, Compare, CtaBand, Faq, Hero, Perks, Process, Services, Stats } from "@/components/sections";

export default function HomePage() {
  return (
    <PageShell>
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
      <JsonLd />
    </PageShell>
  );
}
