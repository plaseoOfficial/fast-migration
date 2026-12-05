/**
 * Boutique einrichten (/ladenbau/boutique-einrichten/) — Produktseite im ladenbau-Cluster.
 * Struktur wie die Gewerbe-Schwesterseite bueroschraenke-nach-mass (Vorlage = Obergrenze
 * der Textdichte). Copy aus dem Authoring-Lauf 2026-11-25 (Chef-Fixes eingearbeitet) +
 * Retry 2026-12-02 (FACTS 2026-11-25: Montage deutschlandweit auf Anfrage, kein km-Radius).
 * Facts: seit 1996, eigene Werkstatt Espelkamp, >81.000 Einzelteile, eigenes Montageteam,
 * kostenloses Aufmaß (auch Gewerbe), Lieferung bundesweit, PU-Kantenverleimung.
 * Keine Preise, keine Maße, kein Boutique-Referenzprojekt (Kit §8/§9b).
 */

const SITE = "https://www.fast-systemmoebel.de";
const PATH = "/ladenbau/boutique-einrichten/";

/** Page metadata (page.tsx liest sie). Title ≤ 60 Z., Description ≤ 155 Z. */
export const boutiqueMeta = {
  metaTitle: "Boutique einrichten: Ladenmöbel nach Maß vom Tischler",
  metaDescription: "Wandsystem, Anprobe, Kassentheke, Stauraum: Ihre Boutique-Einrichtung nach Maß, umbaubar für jede Kollektion. Gefertigt in Espelkamp, Aufmaß kostenlos.",
};

export const boutiqueHero = {
  bgImage: "/images/schrank-unter-treppe/montage-tischler-espelkamp.jpg",
  imageAlt: "Zwei Tischler von Fast Systemmöbel montieren eine Holzlamellenwand an einer Treppe, daneben ein verglaster Besprechungsraum",
  title: "Boutique einrichten mit Ladenmöbeln nach Maß",
  intro: "Wir bauen Ihre Boutique komplett nach Maß ein: die Wand für hängende Ware, Tische und Podeste, Anprobe, Kassen- und Packtheke und den Stauraum für Nachschub. Gefertigt wird alles in unserem Meisterbetrieb in Espelkamp. Das Aufmaß vor Ort kostet Sie nichts.",
  breadcrumb: [
    {
      label: "Fast Systemmöbel",
      href: "/",
    },
    {
      label: "Gewerbe",
      href: "/gewerbe/",
    },
    {
      label: "Ladenbau",
      href: "/ladenbau/",
    },
    {
      label: "Boutique einrichten",
    },
  ],
};

export const boutiqueIntroStats = {
  since: "seit 1996",
  sinceSub: "Fertigen wir Möbel nach Maß, heute in unserer eigenen Werkstatt in Espelkamp.",
  heading: "Gebaut für Ware, die hängt und wechselt",
  introBefore: "Wir richten die Möbel danach aus, was bei Ihnen hängt und liegt, und nach dem",
  introBold: "Rhythmus Ihrer Kollektionen",
  introAfter: ". Die Wand von heute muss auch die Ware der nächsten Saison aufnehmen.",
  bandImage: "/images/ladenbau/warentraeger-fertigung-eigene-tischlerei-espelkamp.jpg",
  bandAlt: "Stufenförmiger Warenträger aus Holz mit eingelassenen Edelstahlschalen in der Werkstatt von Fast Systemmöbel",
  col1Title: "Erst die Ware, dann die Möbel",
  col1Body: "Am Anfang steht Ihre Ware: Mäntel oder Shirts, Schmuck oder Schuhe. Danach planen wir Wand, Tische, Anprobe und Theke für Ihre Fläche.",
  col1CtaLabel: "Boutique-Einrichtung anfragen",
  col1CtaHref: "#anfrage",
  col2Body: "Jedes Teil bauen wir selbst, ohne Subunternehmer. Vom Aufmaß bis zur Montage haben Sie einen Ansprechpartner. Für eine zweite Filiale fertigen wir die Einrichtung noch einmal.",
  counterTarget: 72,
  counterDuration: 2000,
  counterSuffix: "K+",
  col3Title: "gefertigte Einzelteile",
  col3Body: "Über 81.000 Einzelteile haben unsere Fertigung schon verlassen. Aufmaß und Montage übernimmt unser eigenes Team, deutschlandweit auf Anfrage. Geliefert wird bundesweit.",
  col3CtaLabel: "Projekt anfragen",
  col3CtaHref: "#anfrage",
};

/** SpecTable (shared): Tabelle 1 „Was braucht meine Boutique?" (Kit §3 A). */
export const boutiqueBausteine = {
  heading: "Welche Möbel braucht eine Boutique?",
  intro: "Sieben Bausteine finden sich in fast jeder Boutique. Welche davon Sie brauchen und wie groß sie ausfallen, entscheiden Ihr Sortiment und Ihre Fläche.",
  firstColLabel: "Baustein",
  columns: ["Aufgabe in der Boutique", "Was wir dafür planen"],
  highlightColumn: 0,
  rows: [
    {
      label: "Wandsystem für hängende Ware",
      values: [
        "Hier hängt der Großteil der Kollektion, gut sichtbar vom Eingang aus.",
        "Kleiderstangen, Fachböden und Warenträger, umbaubar geplant statt fest verbaut.",
      ],
    },
    {
      label: "Präsentationstische und Podeste",
      values: [
        "Gefaltete Ware und Accessoires im Mittelraum, von allen Seiten erreichbar.",
        "Form und Höhe richten sich nach Ihrem Laden. Auf Wunsch mit Stauraum darunter.",
      ],
    },
    {
      label: "Vitrine für Accessoires",
      values: [
        "Schmuck, Taschen und Schuhe bekommen einen eigenen Platz und gehen zwischen den Kleidern nicht unter.",
        "Vitrinen und Präsentationsmöbel, passend zu Ware und Ladenbild.",
      ],
    },
    {
      label: "Umkleide und Anprobe",
      values: [
        "Ihre Kundschaft probiert in Ruhe an, ohne Gedränge.",
        "Blickdichte, solide Kabinen als Teil des Innenausbaus. Wie die Kabine ausgeführt wird, legen wir in der 3D-Planung fest.",
      ],
    },
    {
      label: "Kassen- und Packtheke",
      values: [
        "Kassieren und Verpacken an einem Platz, Tüten griffbereit.",
        "Kompakt gebaut, mit Platz für Ihr Kassensystem. Darunter Fächer für Tüten, Seidenpapier und Nachschub.",
      ],
    },
    {
      label: "Schaufenster-Einbauten",
      values: [
        "Zeigt schon von der Straße aus, was Ihre Boutique ausmacht.",
        "Podeste und Rückwände, passend zur Tiefe Ihrer Fensternische.",
      ],
    },
    {
      label: "Stauraum für Nachschub",
      values: [
        "Für Ware, Kartons und Verpackung, wenn es kein eigenes Lager gibt.",
        "Unterbauten unter Tischen und Theke, dazu Schränke im hinteren Bereich.",
      ],
    },
  ],
};

/** SegmentCards (shared): Boutique-Zonen als Raumbild (Kit §3 B), keine Schrittfolge. */
export const boutiqueZonen = {
  heading: "Wie passt das alles auf eine kleine Fläche?",
  intro: "Platz zu verschenken hat kaum eine Boutique. Deshalb bekommt jede Zone ihren festen Ort und Möbel, die genau dorthin passen. So sieht das typischerweise aus. Wie Sie bei der Planung Schritt für Schritt vorgehen, zeigt unser [Ratgeber zur Ladenplanung](/ladenbau/ladeneinrichtung-planung/).",
  segments: [
    {
      title: "Eingang und Schaufenster",
      body: "Hier entscheidet sich, ob jemand hereinkommt. Im Schaufenster liegt eine Auswahl, der Eingang bleibt frei. Wer eintritt, schaut sofort auf die Wand mit der Kollektion.",
    },
    {
      title: "Wand mit hängender Ware",
      body: "Die längste Wand gehört der Kollektion. Hängende und gefaltete Ware wechseln sich ab. So bleibt die Wand übersichtlich und wirkt nicht wie ein Lager.",
    },
    {
      title: "Mittelraum mit Tischen und Podesten",
      body: "Hier liegen gefaltete Ware, Accessoires und die aktuelle Auswahl. Tische und Podeste stehen so, dass man bequem um sie herumgeht und die Wand dahinter im Blick behält.",
    },
    {
      title: "Anprobe",
      body: "Die Umkleide liegt etwas abseits, aber nicht versteckt. Davor Spiegelfläche und gutes Licht, auf Wunsch auch eine Sitzgelegenheit für die Begleitung.",
    },
    {
      title: "Kasse und Packen",
      body: "Die Theke steht meist nahe am Eingang, mit Blick auf Laden und Anprobe. Wer bezahlt oder auf die verpackte Ware wartet, steht niemandem im Weg.",
    },
    {
      title: "Nachschub",
      body: "Der Vorrat liegt dort, wo Sie ihn brauchen: Tüten an der Kasse, Größen zum Nachlegen nah an der Wand, Kartons hinten. Auf der Verkaufsfläche sieht man davon nichts.",
    },
  ],
};

/** SpecTable (shared): Tabelle 2 „Was beim Aufmaß aufgenommen wird" (Kit §3 C), OHNE Zahlen. */
export const boutiqueAufmass = {
  heading: "Passt Maßarbeit in meinen Raum?",
  intro: "Zum kostenlosen Aufmaß kommen wir in Ihre Boutique und nehmen Wände, Nischen und Anschlüsse auf. Maße nennen wir erst danach, denn sie gelten nur für Ihren Raum.",
  firstColLabel: "Bereich",
  columns: ["Was wir beim Aufmaß aufnehmen und entscheiden"],
  highlightColumn: 0,
  rows: [
    {
      label: "Wände",
      values: [
        "Länge, Höhe, Unebenheiten, dazu Fenster, Heizkörper und Pfeiler. Daraus bauen wir ein Wandsystem von Wand zu Wand, ohne Passleisten.",
      ],
    },
    {
      label: "Anprobe",
      values: ["Ob Ecke oder Nische besser passt, wie hoch die Decke ist und wo Licht und Strom anliegen."],
    },
    {
      label: "Kasse",
      values: ["Wo sie zum Eingang liegt und wie viel Platz Ihr Kassensystem braucht."],
    },
    {
      label: "Schaufenster",
      values: ["Wie tief die Nische ist und ob die Rückwand offen bleibt oder den Laden abschließt."],
    },
    {
      label: "Mittelraum",
      values: [
        "Wie breit die Durchgänge zwischen Tischen und Podesten bleiben, damit sich niemand vorbeidrängen muss.",
      ],
    },
    {
      label: "Altbau oder verwinkelte Fläche",
      values: [
        "Schiefe Wände und Vorsprünge gehören im Altbau dazu. Wir fertigen nach Ihren Maßen statt nach einem Systemraster, auch bei ungewohnten Winkeln.",
      ],
    },
  ],
};

/** SegmentCards (shared): Kollektionswechsel, Licht, Schaufenster/CI, Material + PU-Kante (Kit §3 D/E/F). */
export const boutiqueKonzept = {
  heading: "Was die Einrichtung im Alltag einer Boutique leisten muss",
  intro: "Mit jeder Saison bekommt eine Boutique ein neues Gesicht. Die Einrichtung muss das mitmachen und dabei den täglichen Betrieb aushalten.",
  segments: [
    {
      title: "Umbaubar für jede Kollektion",
      body: "Wir planen die Wand so, dass sich Stangen und Böden versetzen und Warenträger austauschen lassen. Aus der Wand mit Mänteln wird im Frühjahr eine Wand für Blusen und Accessoires.",
    },
    {
      title: "Licht als Teil des Konzepts",
      body: "Stoffe zeigen ihre echte Farbe nur im passenden Licht. Deshalb planen wir die Beleuchtung für Wand, Tische, Spiegel und Anprobe gleich mit, statt sie später nachzurüsten.",
    },
    {
      title: "Schaufenster und Markenauftritt",
      body: "Schaufenster, Visual Merchandising und Innenausbau mit Boden, Wand, Decke und Trennwänden bekommen Sie bei uns aus einer Hand. Wir arbeiten mit Ihrer CI und bringen eigene Vorschläge zu Gestaltung und Material mit. Was wir sonst noch bauen, zeigen [unsere Ladenbau-Leistungen](/ladenbau/).",
    },
    {
      title: "Material und PU-Kante",
      body: "Wir verarbeiten Massivholz und branchenübliche Werkstoffe. Gegen Theken- und Tischkanten stoßen jeden Tag Taschen und Bügel. Deshalb verschließen wir diese Kanten mit PU-Kantenverleimung, fugenlos und feuchtigkeitsbeständig.",
    },
  ],
};

/** ProcessSteps (shared): Ablauf + Region (Kit §3 H). */
export const boutiqueProcess = {
  eyebrow: "Ablauf",
  heading: "Wie Ihre Boutique-Einrichtung entsteht",
  image: "/images/schrank-unter-treppe/aufmass-planung-nach-mass.jpg",
  imageAlt: "Zwei Personen blättern am Holztisch gemeinsam in einem Katalog mit Möbelabbildungen",
  steps: [
    {
      title: "Beratung am Telefon oder vor Ort",
      description: "Rufen Sie uns an unter 05771 9138312, oder wir kommen in Ihren Laden. Wir klären Sortiment und Fläche und ob Sie neu eröffnen oder umbauen.",
    },
    {
      title: "Kostenloses Aufmaß",
      description: "Wenn Sie ein [kostenloses Aufmaß vereinbaren](/kontakt/), messen wir vor Ort alles aus, was die Einrichtung berührt: Wände, Pfeiler, Schaufensternische, Strom- und Lichtanschlüsse.",
    },
    {
      title: "3D-Planung und Freigabe",
      description: "Aus den Maßen entsteht eine technische 3D-Planung mit Wandsystem, Tischen, Anprobe und Theke. Sie geben erst frei, wenn alles stimmt. Danach nennen wir Ihnen einen verbindlichen Termin.",
    },
    {
      title: "Fertigung in Espelkamp",
      description: "In unserer Werkstatt schneiden wir zu, verleimen die Kanten und bereiten alles so vor, dass bei Ihnen nur noch der Einbau bleibt.",
    },
    {
      title: "Montage durch unser Team",
      description: "Den Einbau übernimmt unser eigenes Team, deutschlandweit auf Anfrage. Auf Wunsch kommen wir außerhalb Ihrer Öffnungszeiten, etwa beim Umbau einer bestehenden Boutique.",
    },
  ],
};

/** SpecTable (shared): Tabelle 3 Kostenfaktoren (Kit §3 G). KEINE Preise/€-Zahlen (Kit §8). */
export const boutiqueKosten = {
  heading: "Was kostet es, eine Boutique einzurichten?",
  intro: "Das hängt von Material, Umfang und Aufwand in Ihrer Boutique ab. Einen Pauschalpreis oder einen Preis pro Quadratmeter nennen wir deshalb nicht. Nach dem Aufmaß bekommen Sie ein individuelles Angebot.",
  firstColLabel: "Kostenfaktor",
  columns: ["Wovon er in der Boutique abhängt"],
  highlightColumn: 0,
  rows: [
    {
      label: "Wandmeter und Warenträger",
      values: [
        "Wie lang die bestückte Wand wird und wie viele Stangen, Böden und Warenträger versetzbar sein sollen.",
      ],
    },
    {
      label: "Umkleiden",
      values: ["Wie viele Kabinen Sie brauchen und wie aufwendig sie ausgeführt werden."],
    },
    {
      label: "Kassen- und Packtheke",
      values: [
        "Wie groß die Theke wird und wie viel Stauraum sie darunter für Tüten, Verpackung und Nachschub braucht.",
      ],
    },
    {
      label: "Tische, Podeste, Vitrinen",
      values: ["Anzahl und Form der Möbel im Mittelraum, dazu Vitrinen für Accessoires."],
    },
    {
      label: "Licht, Schaufenster, Innenausbau",
      values: [
        "Ob wir nur die Möbel bauen oder das ganze Shopkonzept mit Beleuchtung, Schaufenster, Boden, Wand und Decke übernehmen.",
      ],
    },
    {
      label: "Oberflächen und Markenfarben",
      values: ["Massivholz oder andere Werkstoffe, dazu Oberflächen und Farben nach Ihrer CI."],
    },
    {
      label: "Montage außerhalb der Öffnungszeiten",
      values: [
        "Ob der Einbau außerhalb Ihrer Öffnungszeiten stattfinden soll, etwa bei einem Umbau im laufenden Betrieb.",
      ],
    },
  ],
};

export const boutiqueTestimonialsHeading = "Was unsere Gewerbekunden sagen";

export const boutiqueFaq = {
  heading: "Häufige Fragen zur Boutique-Einrichtung",
  items: [
    {
      question: "Lässt sich die Einrichtung für jede neue Kollektion umstellen?",
      answer: "Ja, genau dafür planen wir das Wandsystem. Beim Aufmaß fragen wir nach Ihren Saisons: Was hängt im Winter an der Wand, was im Sommer, was liegt gefaltet auf den Tischen? Danach legen wir fest, wo Sie später umstellen können.",
    },
    {
      question: "Wann sollte ich Sie anfragen, wenn die Boutique erst eröffnet?",
      answer: "So früh wie möglich. Am Telefon beraten wir Sie schon, bevor der Laden feststeht. Für das Aufmaß brauchen wir dann die feste Fläche. Einen verbindlichen Montagetermin gibt es nach dem Aufmaß und Ihrer Freigabe der 3D-Planung.",
    },
    {
      question: "Was sollte ich zum ersten Gespräch mitbringen?",
      answer: "Ein Grundriss oder ein paar Fotos der Fläche helfen, dazu eine grobe Vorstellung von Sortiment und Kollektionswechseln. Pflicht ist nichts davon. Was fehlt, nehmen wir beim Aufmaß auf.",
    },
    {
      question: "Meine Fläche ist klein oder verwinkelt, mit Pfeilern oder einer Schaufensternische. Lohnt sich Maßanfertigung trotzdem?",
      answer: "Gerade da. Katalogmöbel hören am Pfeiler oder an der Fensternische auf, oft mit einer Lücke. Wir bauen um den Pfeiler herum und setzen in die Nische ein passendes Fach oder Podest. Was möglich ist, sehen wir beim Aufmaß.",
    },
    {
      question: "Können Sie eine Umkleide oder den Kassenplatz barrierefrei planen?",
      answer: "Ja, auf Anfrage. Für öffentlich zugängliche Verkaufsstätten gilt als Planungsgrundlage die DIN 18040-1. Was davon in Ihrer Boutique umzusetzen ist, klären wir beim Aufmaß und halten es in der 3D-Planung fest.",
    },
  ],
};

const boutiqueTypes = boutiqueBausteine.rows.map((r) => r.label);

/**
 * JSON-LD wie bei den Gewerbe-Schwesterseiten (bueroschraenke-nach-mass):
 * Service + OfferCatalog (Bausteine als itemOffered), BreadcrumbList (4 Ebenen),
 * FAQPage (1:1 zur sichtbaren FAQ), ItemList. Kein offers/aggregateRating
 * (Preise individuell), kein Product ohne offers.
 */
export const boutiqueJsonLd: Record<string, unknown>[] = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Boutique-Einrichtung nach Maß",
    serviceType: "Maßgefertigte Ladeneinrichtung für Boutiquen und Modegeschäfte",
    url: `${SITE}${PATH}`,
    provider: {
      "@type": "Organization",
      name: "Fast Systemmöbel",
      url: `${SITE}/`,
      telephone: "+4957719138312",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Alte Waldstraße 32",
        postalCode: "32339",
        addressLocality: "Espelkamp",
        addressRegion: "Nordrhein-Westfalen",
        addressCountry: "DE",
      },
    },
    areaServed: { "@type": "Country", name: "DE" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Boutique-Einrichtung nach Maß",
      itemListElement: boutiqueTypes.map((name) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name },
      })),
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Fast Systemmöbel", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "Gewerbe", item: `${SITE}/gewerbe/` },
      { "@type": "ListItem", position: 3, name: "Ladenbau", item: `${SITE}/ladenbau/` },
      { "@type": "ListItem", position: 4, name: "Boutique einrichten", item: `${SITE}${PATH}` },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: boutiqueFaq.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Boutique-Einrichtung: Möbelbausteine",
    itemListElement: boutiqueTypes.map((name, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
    })),
  },
];
