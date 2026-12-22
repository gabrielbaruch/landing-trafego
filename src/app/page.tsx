import { siteConfig } from "@/config/site";
import { faqs } from "@/content/faq";
import { services } from "@/content/services";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Audience } from "@/components/sections/Audience";
import { Methodology } from "@/components/sections/Methodology";
import { Differentials } from "@/components/sections/Differentials";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { CTABand } from "@/components/sections/CTABand";
import { Commitments } from "@/components/sections/Commitments";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQ } from "@/components/sections/FAQ";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${siteConfig.url}/#servico`,
      name: siteConfig.brand,
      description: siteConfig.description,
      url: siteConfig.url,
      image: `${siteConfig.url}/opengraph-image`,
      ...(siteConfig.email ? { email: siteConfig.email } : {}),
      areaServed: "BR",
      founder: {
        "@type": "Person",
        name: siteConfig.name,
        jobTitle: siteConfig.role,
      },
      sameAs: Object.values(siteConfig.social).filter(Boolean),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Serviços de tráfego pago",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: s.title,
            description: s.description,
          },
        })),
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Header />
      <main id="conteudo">
        <Hero />
        <Commitments />
        <About />
        <Services />
        <Audience />
        <Methodology />
        <CTABand />
        <Differentials />
        <Testimonials />
        <ContactCTA />
        <FAQ />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
