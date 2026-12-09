/**
 * Content for `/referenzen/` — the reference hub (aggregator).
 *
 * The page bundles realised projects from both pillars (Privat "Möbel nach Maß"
 * and Gewerbe/Objekt) as a filterable image mosaic (ItemList/CollectionPage).
 * Each project tile links to the matching cluster page today; once individual
 * project detail pages exist (e.g. `/ladenbau/referenzen/...`) the `href`
 * is repointed there and the project is additionally embedded as a teaser block
 * on that cluster page.
 *
 * IMAGES: every photo below was visually verified to actually depict the project
 * it is labelled as (people/team photos are deliberately excluded). Categories
 * are limited to the ones we can back with real photos — Praxis is intentionally
 * omitted until genuine project photos exist (no faking). Gastronomie is backed
 * by the Arminia-Bielefeld-Loge (Fotos vom Kunden, 2026-10): nur Theke/Tresen mit
 * Unterschränken, Wandborde und Sitzbank sind Fast-Arbeit, Geräte/Hocker nicht.
 *
 * Internal links (silo-neutral brand page, so it may link into both pillars):
 *   /moebel-nach-mass/, /kuechen-nach-mass/  (Privat)
 *   /bueroeinrichtung/, /ladenbau/, /serienmoebel/, /gastronomieeinrichtung/  (Gewerbe/Objekt)
 *   /kontakt/ (conversion), /moebelplaner/ (conversion)
 */
import type { ReferenzCategory, ReferenzProject } from "@/components/sections/shared/ReferenzenGrid";
import type { ReferenzHeroImage } from "@/components/sections/shared/ReferenzenHero";

export const PAGE_PATH = "/referenzen/";

export const referenzenHero = {
  title: "Unsere Projekte – privat und gewerblich",
  breadcrumb: [
    { label: "Fast Systemmöbel", href: "/" },
    { label: "Referenzen" },
  ],
  intro:
    "Maßanfertigung seit 1996, gebündelt an einem Ort: realisierte Küchen, Wohnmöbel, Büro- und Objekteinrichtungen aus unserer Werkstatt in Espelkamp. Jedes Projekt zeigt, wie aus Planung, Handwerk und Montage ein fertiger Raum wird.",
  // Collage of real, verified projects across both pillars (mobile 2×2, desktop strip).
  images: [
    { src: "/images/kuechen/kueche-nach-mass-u-form-weiss-esstisch-eiche.jpg", alt: "Weiße U-Küche mit Kochinsel, davor ein Esstisch aus Eiche unter Glaskugel-Pendelleuchten" },
    { src: "/images/2025/11/DSC_9814.jpg", alt: "Sideboard nach Maß in Betonoptik" },
    { src: "/images/2025/11/DSC_9747.jpg", alt: "Konferenzraum mit Tisch nach Maß" },
    { src: "/images/2025/11/DSC_0001.jpg", alt: "Büromöbel nach Maß am Fenster" },
  ] satisfies ReferenzHeroImage[],
};

export const referenzenGrid = {
  eyebrow: "REFERENZEN AUS WERKSTATT UND OBJEKT",
  heading: "Ausgewählte Projekte – privat und gewerblich",
  leadParagraphs: [
    "Wir fertigen für zwei Welten: [maßgefertigte Möbel für Zuhause](/moebel-nach-mass/) und [komplette Einrichtungen für Büro, Ladenbau und Objekt](/gewerbe/). Diese Referenzen bündeln Projekte aus beiden Bereichen – vom ersten Aufmaß bis zur montierten Lösung vor Ort.",
    "Filtern Sie nach Bereich und öffnen Sie ein Projekt, das Ihrem Vorhaben ähnelt. Im jeweiligen Leistungsbereich finden Sie weitere Beispiele, technische Details und den konkreten Ablauf.",
  ],
  categories: [
    { key: "all", label: "Übersicht" },
    { key: "kuechen", label: "Küchen" },
    { key: "moebel", label: "Möbel nach Maß" },
    { key: "buero", label: "Büro" },
    { key: "ladenbau", label: "Ladenbau" },
    { key: "gastro", label: "Gastronomie" },
    { key: "serie", label: "Serie" },
  ] satisfies ReferenzCategory[],
  projects: [
    {
      image: "/images/kuechen/kueche-nach-mass-u-form-weiss-esstisch-eiche.jpg",
      imageAlt: "Weiße U-Küche mit Kochinsel, davor ein Esstisch aus Eiche unter Glaskugel-Pendelleuchten",
      category: "Küchen nach Maß",
      categoryKey: "kuechen",
      title: "Offene Wohnküche mit Kochinsel",
      meta: "Privat · Küche",
      description:
        "Grifflose Fronten, eine freistehende Kochinsel und zentimetergenau eingepasster Stauraum bis unter die Decke – als ein durchgehendes Wohnkonzept geplant, gefertigt und montiert.",
      href: "/kuechen-nach-mass/",
    },
    {
      image: "/images/2026/05/variante_1778229163946_1-scaled.jpg",
      imageAlt: "Grifflose Küche nach Maß mit beleuchteter Holzdecke",
      category: "Küchen nach Maß",
      categoryKey: "kuechen",
      title: "Grifflose Küche mit Holzdecke",
      meta: "Privat · Küche",
      description:
        "Ruhige graue Fronten, eine durchgehende Arbeitsplatte und eine hinterleuchtete Holzdecke setzen die Küche in Szene. Geräte sind flächenbündig integriert.",
      href: "/kuechen-nach-mass/",
    },
    {
      image: "/images/2025/11/DSC_9814.jpg",
      imageAlt: "Schwebendes Sideboard nach Maß in Betonoptik in einem Büro",
      category: "Büroeinrichtung",
      categoryKey: "buero",
      title: "Sideboard-Stauraum in Betonoptik",
      meta: "Gewerbe · Büro",
      description:
        "Ein schwebendes Sideboard in Betonoptik mit dunkler Stirnseite – als ruhiger Stauraum im Büro, exakt auf die Wand und den Raum abgestimmt.",
      href: "/bueroeinrichtung/bueroschraenke-nach-mass/",
    },
    {
      image: "/images/2025/11/20161103_150622294_iOS-scaled.jpg",
      imageAlt: "Maßgefertigter Einbauschrank mit offenen Fächern in Anthrazit",
      category: "Möbel nach Maß",
      categoryKey: "moebel",
      title: "Einbauschrank mit offenen Fächern",
      meta: "Privat · Schlafzimmer",
      description:
        "Ein raumhoher Einbauschrank in Anthrazit verbindet geschlossene Flächen mit offenen Fächern und Schubladen – passgenau von Wand zu Wand gebaut.",
      href: "/einbauschraenke-nach-mass/kleiderschrank-nach-mass/",
    },
    {
      image: "/images/einbauschrank-dachschraege/dachschraegenschrank-nach-mass-trapezform-schlafzimmer.jpg",
      imageAlt: "Dachschrägenschrank nach Maß, trapezförmig an beide Dachschrägen angepasst",
      category: "Möbel nach Maß",
      categoryKey: "moebel",
      title: "Dachschrägenschrank über die ganze Wand",
      meta: "Privat · Schlafzimmer",
      description:
        "Ein Schrank für die Dachschräge, der beiden Schrägen exakt folgt und die volle Wandbreite bis unter das Dach nutzt. Vom Kniestock bis zur Spitze passgenau eingeteilt.",
      href: "/einbauschraenke-nach-mass/einbauschrank-dachschraege/",
    },
    {
      image: "/images/schrank-unter-treppe/schrank-unter-treppe-nach-mass-stufen-schubladen.jpg",
      imageAlt: "Schrank unter der Treppe nach Maß mit Schubladen in den Treppenstufen und Spiegel",
      category: "Möbel nach Maß",
      categoryKey: "moebel",
      title: "Stufenschrank unter der Treppe",
      meta: "Privat · Flur",
      description:
        "Ein Schrank unter der Treppe, bei dem jede Stufe zum Schubfach wird. Der keilförmige Raum unter den Stufen ist bis in die tiefe Ecke passgenau als Stauraum genutzt.",
      href: "/einbauschraenke-nach-mass/schrank-unter-treppe/",
    },
    {
      image: "/images/2025/11/DSC_9747.jpg",
      imageAlt: "Konferenzraum mit großem Tisch nach Maß und schwarzen Stühlen",
      category: "Büroeinrichtung",
      categoryKey: "buero",
      title: "Konferenzraum mit Tisch nach Maß",
      meta: "Gewerbe · Büro",
      description:
        "Ein großer Konferenztisch aus Holz, dazu Sideboard und Medienwand – ein repräsentativer Besprechungsraum, abgestimmt auf den Büroalltag.",
      href: "/bueroeinrichtung/konferenztisch-nach-mass/",
    },
    {
      image: "/images/2025/11/DSC_0001.jpg",
      imageAlt: "Arbeitsplatz mit Schreibtisch und Stauraum-Korpus am Fenster",
      category: "Büroeinrichtung",
      categoryKey: "buero",
      title: "Arbeitsplatz & Stauraum im Büro",
      meta: "Gewerbe · Büro",
      description:
        "Schreibtisch und Stauraum-Korpus als Einheit direkt am Fenster – funktionale Büromöbel nach Maß mit klaren, robusten Oberflächen.",
      href: "/bueroeinrichtung/bueromoebel-nach-mass/",
    },
    {
      image: "/images/2025/11/WhatsApp-Bild-2025-01-16-um-12.34.29_b25a14a5.jpg",
      imageAlt: "Obst- und Gemüseabteilung im MixMarkt Espelkamp mit Holzlamellenwand",
      category: "Ladenbau",
      categoryKey: "ladenbau",
      title: "Ladeneinrichtung MixMarkt Espelkamp",
      meta: "Gewerbe · Ladenbau",
      description:
        "Komplette Ladeneinrichtung für den MixMarkt Espelkamp – von der Holzlamellenwand über die beleuchtete Obst- und Gemüseabteilung bis zu den Warenregalen, geplant und montiert aus einer Hand.",
      href: "/ladenbau/",
    },
    {
      image: "/images/gastronomie/gastronomieeinrichtung-arminia-loge-theke-wandborde.jpg",
      imageAlt:
        "Theke in einer Stadionloge: weiße grifflose Unterschränke, zwei beleuchtete Wandborde und ein Tresen mit Weinkühlschrank und Barhockern",
      category: "Gastronomieeinrichtung",
      categoryKey: "gastro",
      title: "Gastro-Theke und Sitzbank für eine Arminia-Loge",
      meta: "Objekt · Arminia Bielefeld",
      description:
        "Für eine Loge im Stadion von Arminia Bielefeld haben wir Theke und Sitzbank gebaut: weiße, grifflose Unterschränke, zwei beleuchtete Wandborde und ein Tresen, in dem der Weinkühlschrank Platz findet.",
      href: "/gastronomieeinrichtung/",
    },
    {
      image: "/images/2026/01/csm_Kabine_6550b3ca43.jpg",
      imageAlt: "Umkleidekabine für Arminia Bielefeld mit Sitzbänken und Ablagen",
      category: "Serienmöbel",
      categoryKey: "serie",
      title: "Umkleidekabinen für Arminia Bielefeld",
      meta: "Objekt · Arminia Bielefeld",
      description:
        "Für Arminia Bielefeld haben wir den kompletten Innenausbau der Spieler- und Umkleidekabinen übernommen – seriengleiche Kabinen mit Sitzbänken, Haken und Ablagen, gebaut für den täglichen Profibetrieb.",
      href: "/serienmoebel/",
    },
  ] satisfies ReferenzProject[],
};

export const referenzenCtas = {
  final: {
    image: "/images/2025/11/DSC_9934.jpg",
    alt: "Offenes Regal in Holzoptik mit LED-Lichtleisten zwischen den Fächern, daneben eine dunkle Schrankfront in Betonoptik",
    heading: "Erst planen, dann in der Werkstatt sehen.",
    linkText: "Möbel jetzt online planen",
    href: "/moebelplaner/",
  },
};

export const referenzenTestimonialsHeading = "Was unsere Kunden über ihre Projekte sagen";

export const referenzenFaq = {
  heading: "Häufige Fragen zu unseren Referenzen",
  /** FaqSection CTA — explicit so the audit picks up the /kontakt/ link. */
  ctaHref: "/kontakt/",
  ctaLabel: "Beratung anfragen",
  items: [
    {
      question: "Sind die gezeigten Projekte echte Aufträge?",
      answer:
        "Ja. Alle Referenzen stammen aus realisierten Projekten unserer Werkstatt in Espelkamp – privat wie gewerblich. Aus Rücksicht auf unsere Kunden nennen wir nicht zu jedem Projekt Namen oder genaue Adressen.",
    },
    {
      question: "Kann ich ein ähnliches Möbelstück bekommen?",
      answer:
        "Fast immer. Jedes Projekt ist eine Maßanfertigung und damit ein Ausgangspunkt, kein Katalogartikel. Wir passen Maße, Materialien und Details an Ihren Raum und Ihr Budget an.",
    },
    {
      question: "Arbeiten Sie nur in Espelkamp?",
      answer:
        "Wir fertigen in Espelkamp und liefern deutschlandweit. Auf Anfrage montiert unser eigenes Team überall in Deutschland. Viele der gezeigten Projekte sind in Ostwestfalen und der weiteren Region entstanden.",
    },
    {
      question: "Wie komme ich von einer Referenz zu meinem eigenen Projekt?",
      answer:
        "Am schnellsten über ein kurzes Gespräch: Sie zeigen uns, was Ihnen gefällt, wir klären Maße, Material und Ablauf. Alternativ planen Sie erste Ideen direkt im Online-Möbelplaner vor.",
    },
  ],
};
