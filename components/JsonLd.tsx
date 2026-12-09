import { SITE_URL, areas, categories, company, faqs, profiles } from "@/lib/site";

export function JsonLd() {
  const orgId = `${SITE_URL}/#organization`;

  const graph = [
    {
      "@type": "Organization",
      "@id": orgId,
      name: company.name,
      slogan: company.tagline,
      foundingDate: "2013",
      url: SITE_URL,
      logo: `${SITE_URL}/brand/skv-infotech-logo.webp`,
      email: company.email,
      telephone: company.phoneE164,
      sameAs: profiles.map((p) => p.href),
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: company.phoneE164,
          email: company.email,
          contactType: "sales",
          areaServed: "IN",
          availableLanguage: ["en", "ta"],
        },
      ],
    },
    {
      "@type": ["LocalBusiness", "ComputerStore"],
      "@id": `${SITE_URL}/#store`,
      name: company.name,
      parentOrganization: { "@id": orgId },
      url: SITE_URL,
      image: `${SITE_URL}/images/hero-desk-setup.jpg`,
      telephone: company.phoneE164,
      email: company.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: company.address.street,
        addressLocality: `${company.address.locality}, ${company.address.city}`,
        addressRegion: company.address.region,
        postalCode: company.address.postalCode,
        addressCountry: "IN",
      },
      areaServed: areas.slice(0, 40).map((name) => ({ "@type": "Place", name })),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Refurbished IT equipment",
        itemListElement: categories.map((c) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Product", name: c.name, description: c.desc },
        })),
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <script
      type="application/ld+json"
      // JSON.stringify output with "<" escaped so content can never close the script tag.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
