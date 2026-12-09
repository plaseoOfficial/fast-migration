import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/content";
import { lastModified } from "@/lib/seo/lastmod";

/**
 * Indexable routes (flat-IA, trailing slash to match `trailingSlash: true` and
 * the canonical URLs). `/library` is the internal section showcase (noindex)
 * and is intentionally excluded; it is also disallowed in robots.ts.
 */
const ROUTES: Array<{ path: string; priority: number }> = [
  { path: "/", priority: 1 },
  { path: "/moebel-nach-mass/", priority: 0.9 },
  { path: "/kuechen-nach-mass/", priority: 0.8 },
  { path: "/kuechen-nach-mass/kuechenzeile-nach-mass/", priority: 0.7 },
  { path: "/kuechen-nach-mass/kueche-mit-dachschraege/", priority: 0.7 },
  { path: "/kuechen-nach-mass/kueche-planen/", priority: 0.7 },
  { path: "/einbauschraenke-nach-mass/", priority: 0.8 },
  { path: "/einbauschraenke-nach-mass/einbauschrank-dachschraege/", priority: 0.7 },
  { path: "/einbauschraenke-nach-mass/schrank-unter-treppe/", priority: 0.7 },
  { path: "/einbauschraenke-nach-mass/kleiderschrank-nach-mass/", priority: 0.7 },
  { path: "/einbauschraenke-nach-mass/garderobe-nach-mass/", priority: 0.7 },
  { path: "/einbauschraenke-nach-mass/einbauschrank-kosten/", priority: 0.7 },
  { path: "/einbauschraenke-nach-mass/nischenschrank-nach-mass/", priority: 0.7 },
  { path: "/einbauschraenke-nach-mass/begehbarer-kleiderschrank-nach-mass/", priority: 0.7 },
  { path: "/badmoebel-nach-mass/", priority: 0.8 },
  { path: "/badmoebel-nach-mass/waschtisch-nach-mass/", priority: 0.7 },
  { path: "/badmoebel-nach-mass/waschtischunterschrank-nach-mass/", priority: 0.7 },
  { path: "/badmoebel-nach-mass/badschrank-nach-mass/", priority: 0.7 },
  { path: "/wohnmoebel-nach-mass/", priority: 0.8 },
  { path: "/wohnmoebel-nach-mass/regal-nach-mass/", priority: 0.7 },
  { path: "/wohnmoebel-nach-mass/buecherregal-nach-mass/", priority: 0.7 },
  { path: "/wohnmoebel-nach-mass/wohnwand-nach-mass/", priority: 0.7 },
  { path: "/wohnmoebel-nach-mass/raumteiler-nach-mass/", priority: 0.7 },
  { path: "/hauswirtschaftsraum/", priority: 0.8 },
  { path: "/hauswirtschaftsraum/waschmaschinenschrank-nach-mass/", priority: 0.7 },
  { path: "/hauswirtschaftsraum/planen/", priority: 0.7 },
  { path: "/gewerbe/", priority: 0.8 },
  { path: "/ladenbau/", priority: 0.8 },
  { path: "/ladenbau/ladeneinrichtung-planung/", priority: 0.7 },
  { path: "/ladenbau/boutique-einrichten/", priority: 0.7 },
  { path: "/bueroeinrichtung/", priority: 0.8 },
  { path: "/bueroeinrichtung/bueroplanung/", priority: 0.7 },
  { path: "/bueroeinrichtung/bueromoebel-nach-mass/", priority: 0.7 },
  { path: "/bueroeinrichtung/bueroschraenke-nach-mass/", priority: 0.7 },
  { path: "/bueroeinrichtung/konferenzraum-einrichten/", priority: 0.7 },
  { path: "/bueroeinrichtung/konferenztisch-nach-mass/", priority: 0.7 },
  { path: "/gastronomieeinrichtung/", priority: 0.8 },
  { path: "/serienmoebel/", priority: 0.8 },
  { path: "/leitstellenmoebel/", priority: 0.8 },
  { path: "/praxiseinrichtung/", priority: 0.8 },
  { path: "/ratgeber/holzarten-materialien-moebel/", priority: 0.6 },
  { path: "/leistungen/", priority: 0.7 },
  { path: "/ueber-uns/", priority: 0.6 },
  { path: "/referenzen/", priority: 0.7 },
  { path: "/moebelplaner/", priority: 0.7 },
  { path: "/kontakt/", priority: 0.6 },
  { path: "/impressum/", priority: 0.3 },
  { path: "/datenschutz/", priority: 0.3 },
  { path: "/agb/", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map(({ path, priority }) => {
    // lastmod nur, wenn das Git-Datum belegt ist (siehe lastmod.ts). Ohne
    // lastmod erfuhr Google bis 10/2026 nicht, welche Seiten neu oder geändert
    // sind — neue Seiten blieben wochenlang unentdeckt.
    const lastmod = lastModified(path);
    return {
      url: `${SITE_URL}${path}`,
      ...(lastmod ? { lastModified: lastmod } : {}),
      changeFrequency: "monthly",
      priority,
    };
  });
}
