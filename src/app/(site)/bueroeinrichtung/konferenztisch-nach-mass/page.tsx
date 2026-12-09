import type { Metadata } from "next";
import { PrivatPageLayout } from "@/components/layouts/PrivatPageLayout";
import { MnmHero } from "@/components/sections/privat/MnmHero";
import { MnmIntroStats } from "@/components/sections/privat/MnmIntroStats";
import { ProcessSteps } from "@/components/sections/shared/ProcessSteps";
import { SpecTable } from "@/components/sections/shared/SpecTable";
import { SegmentCards } from "@/components/sections/shared/SegmentCards";
import { UspHighlight } from "@/components/sections/shared/UspHighlight";
import { LeistungAnfrage } from "@/components/sections/shared/LeistungAnfrage";
import { AnfrageStreifen } from "@/components/sections/shared/AnfrageStreifen";
import { TestimonialsSection } from "@/components/sections/shared/TestimonialsSection";
import { FaqSection } from "@/components/sections/shared/FaqSection";
import {
  ktHero,
  ktIntroStats,
  ktMasse,
  ktFormen,
  ktAusfuehrung,
  ktTechnik,
  ktProcess,
  ktKosten,
  ktTestimonialsHeading,
  ktFaq,
  ktMeta,
  ktJsonLd,
} from "@/lib/content/konferenztisch-nach-mass";
import { stripJsonLdLinks } from "@/lib/seo/jsonld";

export const metadata: Metadata = {
  title: ktMeta.metaTitle,
  description: ktMeta.metaDescription,
  alternates: { canonical: "/bueroeinrichtung/konferenztisch-nach-mass/" },
  openGraph: {
    images: [
      {
        url: "/opengraph-image.jpg",
        width: 1200,
        height: 630,
        alt: "Fast Systemmöbel – Möbel nach Maß aus dem Meisterbetrieb in Espelkamp",
      },
    ],
    title: ktMeta.metaTitle,
    description: ktMeta.metaDescription,
    url: "/bueroeinrichtung/konferenztisch-nach-mass/",
    locale: "de_DE",
    type: "website",
    siteName: "Fast Systemmöbel",
  },
};

export default function KonferenztischNachMassPage() {
  return (
    <PrivatPageLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(stripJsonLdLinks(ktJsonLd)) }}
      />

      <MnmHero {...ktHero} />
      <MnmIntroStats {...ktIntroStats} />

      {/* Anfrageblock: ersetzt den ersten Bild-Aufruf */}
      <LeistungAnfrage variante="gewerbe" seite="Konferenztisch" objektart="Büro" />

      <SpecTable {...ktMasse} />
      <SegmentCards {...ktFormen} />
      <SegmentCards {...ktAusfuehrung} />
      <UspHighlight {...ktTechnik} />
      <ProcessSteps {...ktProcess} />
      <SpecTable {...ktKosten} />
      <TestimonialsSection heading={ktTestimonialsHeading} />

      {/* Streifen: ersetzt den zweiten Bild-Aufruf, springt zum Anfrageblock */}
      <AnfrageStreifen variante="gewerbe" />

      <FaqSection
        heading={ktFaq.heading}
        items={ktFaq.items}
        ctaLabel="Weitere Fragen? Jetzt anfragen"
        ctaHref="/kontakt/"
      />
    </PrivatPageLayout>
  );
}
