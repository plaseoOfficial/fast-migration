import type { Metadata } from "next";
import { PrivatPageLayout } from "@/components/layouts/PrivatPageLayout";
import { MnmHero } from "@/components/sections/privat/MnmHero";
import { MnmIntroStats } from "@/components/sections/privat/MnmIntroStats";
import { ProcessSteps } from "@/components/sections/shared/ProcessSteps";
import { SpecTable } from "@/components/sections/shared/SpecTable";
import { SegmentCards } from "@/components/sections/shared/SegmentCards";
import { LeistungAnfrage } from "@/components/sections/shared/LeistungAnfrage";
import { AnfrageStreifen } from "@/components/sections/shared/AnfrageStreifen";
import { TestimonialsSection } from "@/components/sections/shared/TestimonialsSection";
import { FaqSection } from "@/components/sections/shared/FaqSection";
import {
  boutiqueMeta,
  boutiqueHero,
  boutiqueIntroStats,
  boutiqueBausteine,
  boutiqueZonen,
  boutiqueAufmass,
  boutiqueKonzept,
  boutiqueProcess,
  boutiqueKosten,
  boutiqueTestimonialsHeading,
  boutiqueFaq,
  boutiqueJsonLd,
} from "@/lib/content/boutique-einrichten";
import { stripJsonLdLinks } from "@/lib/seo/jsonld";

export const metadata: Metadata = {
  title: boutiqueMeta.metaTitle,
  description: boutiqueMeta.metaDescription,
  alternates: { canonical: "/ladenbau/boutique-einrichten/" },
  openGraph: {
    images: [
      {
        url: "/opengraph-image.jpg",
        width: 1200,
        height: 630,
        alt: "Fast Systemmöbel – Möbel nach Maß aus dem Meisterbetrieb in Espelkamp",
      },
    ],
    title: boutiqueMeta.metaTitle,
    description: boutiqueMeta.metaDescription,
    url: "/ladenbau/boutique-einrichten/",
    locale: "de_DE",
    type: "website",
    siteName: "Fast Systemmöbel",
  },
};

export default function BoutiqueEinrichtenPage() {
  return (
    <PrivatPageLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(stripJsonLdLinks(boutiqueJsonLd)) }}
      />

      <MnmHero {...boutiqueHero} />
      <MnmIntroStats {...boutiqueIntroStats} />

      {/* Anfrageblock: ersetzt den ersten Bild-Aufruf */}
      <LeistungAnfrage variante="gewerbe" seite="Boutique einrichten" objektart="Laden" />

      <SpecTable {...boutiqueBausteine} />
      <SegmentCards {...boutiqueZonen} />
      <SpecTable {...boutiqueAufmass} />
      <SegmentCards {...boutiqueKonzept} />
      <ProcessSteps {...boutiqueProcess} />
      <SpecTable {...boutiqueKosten} />
      <TestimonialsSection heading={boutiqueTestimonialsHeading} />

      {/* Streifen: ersetzt den zweiten Bild-Aufruf, springt zum Anfrageblock */}
      <AnfrageStreifen variante="gewerbe" />

      <FaqSection
        heading={boutiqueFaq.heading}
        items={boutiqueFaq.items}
        ctaLabel="Weitere Fragen? Jetzt anfragen"
        ctaHref="/kontakt/"
      />
    </PrivatPageLayout>
  );
}
