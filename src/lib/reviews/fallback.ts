import type { ReviewsData } from "./types";

/**
 * Curated, hand-maintained reviews used when the live Featurable feed is
 * unavailable (no `FEATURABLE_WIDGET_ID` set, fetch error, or empty result).
 *
 * Nur Bewertungen, die im Google-Unternehmensprofil stehen, und zwar WÖRTLICH:
 * nicht kürzen, nicht ergänzen, nicht umformulieren (Abgleich mit dem Profil am
 * 05.12.2026). Die Karten tragen das Google-Logo und stehen unter der Zeile
 * „… Google-Rezensionen“, deshalb gehört hier nichts hinein, was nicht von
 * Google stammt. Kundenstimmen aus anderen Quellen (etwa das Zitat von
 * Arminia Bielefeld) bekommen einen eigenen Platz ohne Google-Logo.
 *
 * `createdAt` bleibt leer: Die Karte zeigt dann kein „vor X Monaten“. Die echten
 * Daten stehen in den Kommentaren; ein erfundenes Datum ist nicht erlaubt.
 */
export const FALLBACK_REVIEWS: ReviewsData = {
  live: false,
  // Muss dem echten Google-Business-Profil entsprechen (Stand 03.12.2026:
  // 4,2★ / 14 Bewertungen). Dieser statische Wert greift nur, solange
  // FEATURABLE_WIDGET_ID nicht gesetzt ist; mit Live-Sync kommt die Zahl direkt
  // vom GBP. Bei neuen Bewertungen hier gegenprüfen/anpassen.
  averageRating: 4.2,
  totalReviewCount: 14,
  profileUrl: null,
  reviews: [
    {
      // Google, 20.03.2018
      id: "fallback-fynn",
      name: "Fynn Sudermann",
      photo: "/images/2026/03/unnamed-2.png",
      rating: 5,
      text: "Heftiger Laden!",
      createdAt: null,
    },
    {
      // Google, 22.07.2019
      id: "fallback-thorsten",
      name: "Thorsten Feldhaus",
      photo: "/images/2026/03/unnamed-1.png",
      rating: 5,
      text: "Klasse Team, hervorragende Arbeit. Kann ich nur jedem empfehlen der eine individuelle und kreative Lösung sucht!",
      createdAt: null,
    },
    {
      // Google, 04.11.2019
      id: "fallback-martin",
      name: "Martin K",
      photo: "/images/testimonial-avatar.png",
      rating: 5,
      text: "Wir haben vor einem Jahr Möbel für unsere Büroräume anfertigen lassen und sind vollkommen zufrieden. Die Beratung vorab war top. Wir wussten ungefähr was wir haben wollten und das Team Fast hat viele gute Ideen eingebracht. Gerne wieder!",
      createdAt: null,
    },
  ],
};
