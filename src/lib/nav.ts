/**
 * Header navigation model — single source of truth for the mega-menu.
 *
 * A leaf with no `href` is a page that is not built yet: it renders greyed and
 * non-clickable with a "bald" badge (we launch clean — no dead links, see
 * docs/seo/internal-linking.md). When the target page ships, add its `href` and
 * the link goes live automatically.
 */

export type NavLeaf = { label: string; href?: string };

export type MegaColumn = { title: string; items: NavLeaf[] };

export type MegaTeaser = {
  image: string;
  heading: string;
  text: string;
  href: string;
  cta: { label: string; href: string };
};

export type NavItem =
  | { label: string; kind: "mega"; columns: MegaColumn[]; teaser: MegaTeaser }
  | { label: string; kind: "dropdown"; items: NavLeaf[] }
  | { label: string; kind: "link"; href: string; highlight?: boolean }
  | { label: string; kind: "cta"; href: string };

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Privat",
    kind: "mega",
    columns: [
      // Produktseiten im Menü (Ben, 2026-10-04): je Cluster die ein bis zwei mit den
      // meisten Impressionen (GSC 28 Tage bis 26.09.2026). Der Dachschrägen-Schrank
      // stand als einzige Produktseite im Menü und war die einzige mit Sichtbarkeit.
      // Bad und Büro haben noch keine Daten — dort reicht vorerst der Cluster.
      // Die Auswahl wird monatlich anhand der GSC-Daten neu vorgeschlagen.
      // Erweitert 29.11.2026 (Max): Produktseiten mit hoher Nachfrage, die bis dahin
      // nur aus ihrem Cluster verlinkt waren, stehen zusätzlich im Menü (begehbarer
      // Kleiderschrank, Kleiderschrank, Garderobe, Waschtisch, Waschmaschinenschrank).
      // Regal nach Maß gehört thematisch zu Wohnräume.
      {
        title: "Wohnräume",
        items: [
          { label: "Möbel nach Maß", href: "/moebel-nach-mass/" },
          { label: "Küchen nach Maß", href: "/kuechen-nach-mass/" },
          { label: "Küche planen", href: "/kuechen-nach-mass/kueche-planen/" },
          { label: "Küche mit Dachschräge", href: "/kuechen-nach-mass/kueche-mit-dachschraege/" },
          { label: "Badmöbel nach Maß", href: "/badmoebel-nach-mass/" },
          { label: "Waschtisch nach Maß", href: "/badmoebel-nach-mass/waschtisch-nach-mass/" },
          { label: "Wohnmöbel nach Maß", href: "/wohnmoebel-nach-mass/" },
          { label: "Regal nach Maß", href: "/wohnmoebel-nach-mass/regal-nach-mass/" },
        ],
      },
      {
        title: "Schränke & Stauraum",
        items: [
          { label: "Einbauschränke nach Maß", href: "/einbauschraenke-nach-mass/" },
          { label: "Kleiderschrank nach Maß", href: "/einbauschraenke-nach-mass/kleiderschrank-nach-mass/" },
          { label: "Begehbarer Kleiderschrank", href: "/einbauschraenke-nach-mass/begehbarer-kleiderschrank-nach-mass/" },
          { label: "Schrank für Dachschräge nach Maß", href: "/einbauschraenke-nach-mass/einbauschrank-dachschraege/" },
          { label: "Garderobe nach Maß", href: "/einbauschraenke-nach-mass/garderobe-nach-mass/" },
          { label: "Schrank unter der Treppe", href: "/einbauschraenke-nach-mass/schrank-unter-treppe/" },
          { label: "Hauswirtschaftsraum nach Maß", href: "/hauswirtschaftsraum/" },
          { label: "Waschmaschinenschrank", href: "/hauswirtschaftsraum/waschmaschinenschrank-nach-mass/" },
          { label: "Alle Leistungen ansehen →", href: "/leistungen/#privat" },
        ],
      },
    ],
    teaser: {
      image: "/images/2025/11/20161103_150622294_iOS-scaled.jpg",
      heading: "Möbel nach Maß",
      text: "Maßgefertigte Lösungen für Küche, Bad, Einbauschrank und Dachschräge.",
      href: "/moebel-nach-mass/",
      cta: { label: "Beratung anfragen", href: "/kontakt/" },
    },
  },
  {
    label: "Gewerbe",
    kind: "mega",
    columns: [
      {
        title: "Einrichtung",
        items: [
          { label: "Gewerbeeinrichtung", href: "/gewerbe/" },
          { label: "Büroeinrichtung", href: "/bueroeinrichtung/" },
          { label: "Gastronomieeinrichtung", href: "/gastronomieeinrichtung/" },
        ],
      },
      {
        title: "Speziallösungen",
        items: [
          { label: "Ladenbau nach Maß", href: "/ladenbau/" },
          { label: "Serienmöbel", href: "/serienmoebel/" },
          { label: "Praxiseinrichtung", href: "/praxiseinrichtung/" },
          { label: "Leitstellenmöbel", href: "/leitstellenmoebel/" },
          { label: "Alle Leistungen ansehen →", href: "/leistungen/#gewerbe" },
        ],
      },
    ],
    teaser: {
      image: "/images/2025/11/DSC_0001.jpg",
      heading: "Gewerbeeinrichtung",
      text: "Funktionale Lösungen für Büro, Praxis, Laden und Gastro.",
      href: "/gewerbe/",
      cta: { label: "Projekt anfragen", href: "/kontakt/" },
    },
  },
  { label: "Möbelplaner", kind: "link", href: "https://moebelplaner.fast-systemmoebel.de/", highlight: true },
  {
    label: "Über uns",
    kind: "dropdown",
    items: [
      { label: "Über uns", href: "/ueber-uns/" },
      { label: "Referenzen", href: "/referenzen/" },
    ],
  },
  { label: "Kontakt", kind: "cta", href: "/kontakt/" },
];
