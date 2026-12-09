/**
 * Content for the `/bueroeinrichtung/konferenztisch-nach-mass/` page: the
 * "Konferenztisch nach Maß" cluster child (Produkt) under the Büroeinrichtung
 * pillar (`/bueroeinrichtung/`, Gewerbe-Silo `buero`). Section set follows the
 * sibling `bueroschraenke-nach-mass` (Vorlage): one topic per section.
 * Winkel laut Kit/Cluster-Map buero.md: diesen einen Besprechungstisch bei Fast
 * bauen lassen (Maß beim Aufmaß, Anschlussfeld und Kabelwege in der 3D-Planung,
 * PU-Kante, Zugangsweg). NICHT die Raumplanung mit Personentabelle, Tischform je
 * Meeting, Akustik, Licht (→ Ratgeber konferenzraum-einrichten, verlinkt).
 *
 * Voice = Fast Systemmöbel (sachlich-handwerklich, B2B, Sie-Form, keine
 * em-dashes). Fakten gegen docs/seo/brand/FACTS.md + kundenwissen.md geprüft.
 * KEINE Preise, keine Lieferzeit in Wochen, keine Holzarten, keine Fast-Maße
 * (Tiefe/Stärke/Höhe), keine Gestelltypen, keine Geräte- oder Modulmarken,
 * keine Elektroinstallation durch Fast, keine Finanzierung (Gewerbe).
 * DGUV-215-441-Werte sind Regelwerks-Richtwerte, keine Fast-Spezifikation.
 *
 * Copy: Authoring-Engine aus dem Research-Kit
 * (docs/seo/research/konferenztisch-nach-mass.kit.md), Lauf 2026-12-09.
 * Bildpfade sind Platzhalter aus dem Büro-Pool, Alt-Texte beschreiben das
 * jeweilige Motiv (siehe Bild-Vorschläge im PR).
 */

const SITE = "https://www.fast-systemmoebel.de";
const PATH = "/bueroeinrichtung/konferenztisch-nach-mass/";
const IMG = "/images/bueroeinrichtung";

export const ktHero = {
  bgImage: `${IMG}/besprechungstisch-nach-mass-massivholz.jpg`,
  imageAlt: "Langer Besprechungstisch aus Massivholz mit schwarzen Stühlen, dahinter eine graue Wand mit Bildschirm",
  title: "Konferenztisch nach Maß vom Tischler",
  intro: "Einen Konferenztisch nach Maß bauen wir für die Länge Ihres Raums, die Zahl der Plätze und Ihre Technik. Als Meisterbetrieb fertigen wir ihn in eigener Werkstatt in Espelkamp, planen Anschlussfeld und Kabelwege in der 3D-Planung und montieren mit eigenem Team. Das Aufmaß ist kostenlos.",
  breadcrumb: [
    { label: "Fast Systemmöbel", href: "/" },
    { label: "Gewerbe", href: "/gewerbe/" },
    { label: "Büroeinrichtung", href: "/bueroeinrichtung/" },
    { label: "Konferenztisch nach Maß" },
  ],
};

export const ktIntroStats = {
  since: "seit 1996",
  sinceSub: "Bauen wir Möbel nach Maß. Auch Tische für Ihren Besprechungsraum.",
  heading: "Ein Besprechungstisch nach Maß für genau Ihren Raum",
  introBefore: "Länge und Form stehen erst fest, wenn wir Ihren",
  introBold: "Raum",
  introAfter: " gesehen haben.",
  bandImage: `${IMG}/besprechungsraum-glas-pflanzkasten-lamellen.jpg`,
  bandAlt: "Gläserner Besprechungsraum mit langem Holztisch und grünen Stühlen, daneben eine Treppe mit Holzlamellen",
  col1Title: "Länge nach Ihrem Raum",
  col1Body: "Serientische gibt es in festen Längen. Ihrer bekommt die Länge, die Ihr Raum hergibt, und das Anschlussfeld dort, wo Sie es brauchen.",
  col1CtaLabel: "Konferenztisch anfragen",
  col1CtaHref: "#anfrage",
  col2Body: "Wir fertigen den Tisch im Familienbetrieb in Espelkamp, in eigener Werkstatt auf Homag-Maschinen. Auf Wunsch bauen wir die [Büroeinrichtung nach Maß](/bueroeinrichtung/) gleich mit.",
  counterTarget: 81,
  counterDuration: 2000,
  counterSuffix: "K+",
  col3Title: "gefertigte Einzelteile",
  col3Body: "Zahlreiche komplette Büroeinrichtungen haben wir in OWL schon umgesetzt. Ein Beispiel aus unseren [Referenzprojekten](/referenzen/): ein großer Konferenztisch aus Holz, dazu Sideboard und Medienwand.",
  col3CtaLabel: "Projekt anfragen",
  col3CtaHref: "#anfrage",
};

/** SpecTable (shared): Tabelle 1 „Welche Maße legen wir fest?" (Kit §3-A). DGUV-Werte = Richtwerte. */
export const ktMasse = {
  heading: "Welche Maße legen wir für Ihren Tisch fest?",
  intro: "Fünf Maße entscheiden, ob Ihr Tisch in den Raum passt und gut zu nutzen ist. Die Richtwerte stammen aus der [DGUV Information 215-441 Büroraumplanung](https://publikationen.dguv.de/regelwerk/dguv-informationen/224/bueroraumplanung-hilfen-fuer-das-systematische-planen-und-gestalten-von-bueros). Wie viele Personen an welche Tischlänge passen, rechnet unser Ratgeber [Konferenzraum planen](/bueroeinrichtung/konferenzraum-einrichten/) vor.",
  firstColLabel: "Maß",
  columns: ["Wovon es abhängt", "So legen wir es fest"],
  highlightColumn: 0,
  rows: [
    { label: "Länge", values: ["Je Platz an der Längsseite 80 cm Breite, mindestens 70 cm bei geringem Bedarf an Arbeitsfläche. Stirnplätze sparen Länge.", "Wie viele Plätze an Längs- und Stirnseiten kommen, legen wir mit Ihnen fest. Daraus ergibt sich die Länge."] },
    { label: "Tiefe", values: ["Anschlussfeld in der Tischmitte, Platz für Unterlagen und Laptop, Abstand zum Gegenüber.", "Einen festen Wert gibt es bei uns nicht. Die Tiefe steht, wenn Anschlussfeld und Unterbau in der 3D-Planung sitzen."] },
    { label: "Beinraum und Unterbau", values: ["80 cm Beinraum unterm Tisch: Dann genügen 60 statt 80 cm Benutzerfläche vor der Kante, bei freiem Zugang von hinten.", "Den Unterbau setzen wir so, dass dieser Beinraum an jedem Platz frei bleibt, auch an den Stirnseiten."] },
    { label: "Platz um den Tisch", values: ["Freier Gang hinter den Stühlen: 0,90 m bis 5, 1,00 m bis 20, 1,20 m bis 50 Personen.", "In der 3D-Planung prüfen wir damit, ob der Tisch passt. Wird es eng, ändern wir den Tisch, nicht die Gänge."] },
    { label: "Zugangsweg", values: ["Türbreite, Treppenhaus und Aufzug auf dem Weg bis in den Besprechungsraum.", "Diesen Weg nehmen wir beim Aufmaß mit auf. Danach planen wir die Konstruktion."] },
  ],
};

/** SegmentCards (shared): Tischformen als bauliche Ausführung (Kit §3-B). */
export const ktFormen = {
  heading: "In welcher Form bauen wir Ihren Konferenztisch?",
  intro: "Jede Form verändert Zuschnitt, Kantenverlauf und Unterbau. Welche Form zu welcher Besprechung passt, zeigt unser Ratgeber zum Konferenzraum.",
  segments: [
    { title: "Rechteckig", body: "Gerade Zuschnitte und gerade Kanten machen das Rechteck zur einfachsten Form in der Fertigung. Es nutzt einen langen, schmalen Raum am besten aus und bietet klare Plätze an Längs- und Stirnseiten." },
    { title: "Bootsform", body: "In der Mitte breiter, zu den Enden schmaler: Die Längskanten laufen als flacher Bogen. Wie stark er ausfällt, legen wir in der 3D-Planung nach der Raumbreite fest. An den schmaleren Enden bleibt mehr Platz für den Gang." },
    { title: "Oval und rund", body: "Die Kante läuft ohne Ecke einmal ringsum, niemand stößt sich an einer Spitze. Rund passt in einen eher quadratischen Raum, oval in einen langen." },
    { title: "Mehrteilig", body: "Mehrere Tischteile, die zusammen eine große Tafel bilden oder einzeln stehen. Damit die Platten später bündig aneinanderliegen, planen wir Teilung und Verbindung von Anfang an mit. Wie viele Teile es werden, hängt von Raum und Runde ab." },
  ],
};

/** SegmentCards (shared): Platte, Kante, Unterbau, Corporate Design (Kit §3-B, §9a-4/5/6). */
export const ktAusfuehrung = {
  heading: "Woraus wir Ihren Konferenztisch bauen",
  intro: "An einem Konferenztisch wird jeden Tag gearbeitet, oft vor Kunden. Danach richten wir Platte, Kante und Unterbau aus.",
  segments: [
    { title: "Platte", body: "Die Tischplatte bauen wir aus Massivholz oder aus branchenüblichen hochwertigen Plattenwerkstoffen, je nachdem, was zu Raum und Einrichtung passt. Wie stark die Platte wird, ergibt sich aus Länge und Unterbau." },
    { title: "PU-Kante", body: "An der Vorderkante liegen jeden Tag Unterarme, Laptops und Unterlagen, und mal kippt ein Glas um. Deshalb verschließen wir die Kanten mit PU-Kantenverleimung, fugenlos und feuchtigkeitsbeständig. So bleibt gerade dort keine offene Fuge, wo am meisten gearbeitet wird." },
    { title: "Unterbau", body: "Den Unterbau planen wir gleich mit der Platte. Er muss die Länge tragen und den Kabelweg nach oben freilassen, ohne einem Stuhl im Weg zu stehen. Wie er aussieht, legen wir gemeinsam in der 3D-Planung fest." },
    { title: "Corporate Design", body: "Farben und Material stimmen wir auf Ihr Corporate Design ab. Bringen Sie dazu Farbwerte oder Muster aus Ihrem Styleguide zur Beratung mit. Soll der Tisch zu vorhandenen Möbeln passen, sehen wir sie uns beim Aufmaß an." },
  ],
};

/** UspHighlight (shared): Technik im Tisch (Kit §3-C, §9b-5). */
export const ktTechnik = {
  eyebrow: "Tischtechnik",
  heading: "Anschlussfeld und Kabelweg planen wir vor dem ersten Schnitt",
  body: "Anschlussfeld, Aussparungen und Kabelweg legen wir in der 3D-Planung fest und bauen sie in den Tisch ein, rund um Ihre Geräte. Display und Kamera bekommen ihre Achse an der Stirnseite. Wer Strom und Daten bis an den Tisch legt, klären wir früh. Router und Netzteile verschwinden auf Wunsch im Sideboard aus unserem [Stauraum fürs Büro nach Maß](/bueroeinrichtung/bueroschraenke-nach-mass/).",
  image: `${IMG}/bueroeinrichtung-konferenzraum-glastisch.jpg`,
  imageAlt: "Besprechungstisch mit Glasplatte und Telefon, an der Ziegelwand ein Bildschirm mit Soundbar",
};

/** ProcessSteps (shared): 4 Schritte (Kit §3-E). */
export const ktProcess = {
  eyebrow: "Ablauf",
  heading: "So entsteht Ihr Konferenztisch nach Maß",
  image: "/images/werkstatt/werkstatt-cnc-zuschnitt-espelkamp.jpg",
  imageAlt: "CNC-Anlage und Plattenzuschnitt in der Werkhalle von Fast Systemmöbel in Espelkamp",
  steps: [
    { title: "Erstes Gespräch", description: "Sie erzählen uns, wie viele Personen am Tisch sitzen sollen und welche Technik dazukommt. Am Telefon, bei Ihnen oder bei uns in Espelkamp." },
    { title: "Kostenloses Aufmaß", description: "Wir messen den Raum aus, halten Strom- und Datenanschlüsse fest und nehmen den Zugangsweg auf." },
    { title: "3D-Planung und Freigabe", description: "In der 3D-Planung sehen Sie Tisch, Stuhlplätze und Kabelwege, bevor auch nur ein Teil zugeschnitten wird. Gefertigt wird erst, wenn Sie freigeben." },
    { title: "Fertigung und Montage", description: "Wir fertigen den Tisch in der eigenen Werkstatt. Unser Montageteam liefert ihn und baut ihn bei Ihnen auf, auf Wunsch außerhalb Ihrer Geschäftszeiten." },
  ],
};

/** SpecTable (shared): Tabelle 2 Kostentreiber. KEINE Preise/€-Zahlen (Kit §3-D, §8). */
export const ktKosten = {
  heading: "Wovon der Preis Ihres Konferenztischs abhängt",
  intro: "Der Preis entsteht aus Material und Aufwand. Beides hängt an den sechs Punkten unten. Ihre Zahl steht im individuellen Angebot, das Sie nach dem kostenlosen Aufmaß bekommen.",
  firstColLabel: "Kostenfaktor",
  columns: ["Was ihn beeinflusst"],
  highlightColumn: 0,
  rows: [
    { label: "Länge und Tiefe der Platte", values: ["Mehr Fläche heißt mehr Material, eine stabilere Platte und mehr Aufwand beim Transport."] },
    { label: "Form", values: ["Bootsform, oval und rund brauchen mehr Zuschnitt und Kantenarbeit als ein Rechteck."] },
    { label: "Material und Oberfläche", values: ["Massivholz oder Plattenwerkstoff, dazu die Behandlung der Oberfläche."] },
    { label: "Technik im Tisch", values: ["Wie viele Anschlussfelder und Aussparungen es werden und wie aufwendig der Kabelweg ausfällt."] },
    { label: "Unterbau", values: ["Die Konstruktion muss die Länge tragen und trotzdem an jedem Platz Beinfreiheit lassen."] },
    { label: "Lieferung und Montage", values: ["Zugangsweg und Etage, dazu der Montagezeitpunkt, etwa außerhalb Ihrer Geschäftszeiten."] },
  ],
};

export const ktTestimonialsHeading = "Was Kunden über die Zusammenarbeit mit uns sagen";

export const ktFaq = {
  heading: "Häufige Fragen zum Konferenztisch nach Maß",
  items: [
    { question: "Wie groß muss ein Konferenztisch für 8, 10 oder 12 Personen sein?", answer: "Rechnen Sie ohne Stirnplätze rund 80 cm je Platz an der Längsseite (DGUV-Richtwert). Rechenbeispiel: 8 Personen, vier je Seite, ergeben mindestens 3,20 m. Für 10 oder 12 Personen rechnen Sie genauso, Gänge und Raumbreite stehen im Ratgeber." },
    { question: "Was kostet ein Konferenztisch nach Maß vom Tischler?", answer: "Eine feste Summe nennen wir vorab nicht, jeder Tisch wird für einen Raum gebaut. Den Preis treiben vor allem Größe, Form, Material und Technik im Tisch. Ihr Angebot bekommen Sie nach dem kostenlosen Aufmaß." },
    { question: "Was muss zur Technik feststehen, bevor der Tisch gebaut wird?", answer: "Welche Geräte am Tisch angeschlossen werden, wo das Anschlussfeld sitzt und wo im Raum Strom und Daten ankommen. Legen Sie zum Aufmaß am besten eine Liste Ihrer Geräte bereit. Alles zusammen halten wir in der 3D-Planung fest." },
    { question: "Kommt ein langer Konferenztisch durch Tür und Treppenhaus?", answer: "Das prüfen wir, bevor gebaut wird. Beim kostenlosen Aufmaß nehmen wir Türen, Treppenhaus und Aufzug bis zum Raum auf. Ob die Platte in einem Stück kommt oder in Teilen, klären wir dabei. Aufgebaut wird vom eigenen Montageteam." },
    { question: "Bauen Sie Besprechungstische auch aus Massivholz?", answer: "Ja, Massivholz ist möglich, ebenso branchenübliche hochwertige Plattenwerkstoffe. Eine feste Kollektion haben wir nicht. Holz und Oberfläche suchen wir in der Beratung gemeinsam aus, passend zu Raum und Corporate Design." },
    { question: "Wie lange dauert es bis zur Montage?", answer: "Einen verbindlichen Termin nennen wir, sobald Aufmaß und 3D-Planung stehen und Sie freigegeben haben. Wie lange die Fertigung dauert, hängt von Form, Material und Technik im Tisch ab. Eine Wochenzahl vorab wäre geraten." },
    { question: "Liefern und montieren Sie auch außerhalb von Ostwestfalen-Lippe?", answer: "Ja. Geliefert wird bundesweit. Aufgebaut wird der Tisch von unserem eigenen Team, deutschlandweit auf Anfrage. Ob und wann das bei Ihnen passt, klären wir im ersten Gespräch." },
  ],
};

export const ktMeta = {
  metaTitle: "Konferenztisch nach Maß vom Tischler | Fast Systemmöbel",
  metaDescription: "Konferenztisch nach Maß aus Espelkamp: Anschlussfeld und Kabelwege in der 3D-Planung, PU-Kante, kostenloses Aufmaß und Montage durch unser eigenes Team.",
};

const ktTypes = ktFormen.segments.map((s) => s.title);

/**
 * JSON-LD wie bei den Büro-Geschwistern (bueroschraenke-nach-mass,
 * bueromoebel-nach-mass): Service + OfferCatalog (Tischformen als itemOffered),
 * BreadcrumbList (4 Ebenen), FAQPage (1:1 zur sichtbaren FAQ).
 * Kein offers-Preis/aggregateRating (Preise individuell).
 */
export const ktJsonLd: Record<string, unknown>[] = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Konferenztisch nach Maß",
    serviceType: "Maßgefertigte Konferenz- und Besprechungstische",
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
      name: "Konferenztische nach Maß",
      itemListElement: ktTypes.map((name) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: `Konferenztisch ${name}` },
      })),
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Fast Systemmöbel", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "Gewerbe", item: `${SITE}/gewerbe/` },
      { "@type": "ListItem", position: 3, name: "Büroeinrichtung", item: `${SITE}/bueroeinrichtung/` },
      { "@type": "ListItem", position: 4, name: "Konferenztisch nach Maß", item: `${SITE}${PATH}` },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: ktFaq.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  },
];
