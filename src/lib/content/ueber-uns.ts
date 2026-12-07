/**
 * Content for the `/ueber-uns/` page — the brand/about authority page.
 * Components under `src/components/sections/ueber/` are presentational; all copy
 * lives here and is passed via props.
 */

export const ueberHero = {
  bgImage: "/images/kuechen/wohnkueche-petrol-kochinsel-eiche.jpg",
  imageAlt: "Wohnküche mit petrolfarbener Wand, Kochinsel mit dicker Eichenplatte und hellgrauen Fronten",
  // Helle Schrankfronten rechts im Bild: Verlauf hinter dem Einstiegstext.
  introScrim:
    "linear-gradient(270deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.35) 40%, rgba(0,0,0,0) 65%), linear-gradient(0deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 60%)",
  title: "Möbel, die Ihr Zuhause verändern",
  intro:
    "Fast Systemmöbel steht für klare Planung, ehrliche Handwerksarbeit und Möbel, die exakt zu Ihrem Alltag passen. Kein Zufall. Kein Standard. Sondern präzise gefertigte Lösungen für Räume in Espelkamp und Umgebung.",
  breadcrumb: [
    { label: "Fast Systemmöbel", href: "/" },
    { label: "Über uns" },
  ],
};

export const ueberTimeline = {
  headingBefore: "Wie alles ",
  headingAccent: "begann",
  headingAfter: " – und warum es heute anders ist",
  intro:
    "1996 startete Johann Fast in einer kleinen Garage in Rahden-Tonnenheide. Damals ging es nur um Küchen, heute geht es um echte Raumlösungen. Viele Kunden erzählen, dass sie erst durch unsere Möbel verstanden haben, wie viel Platz in ihren Räumen steckt. Genau das treibt uns an.",
  years: [
    {
      year: "1996",
      title: "Der Start in der Garage",
      body: "Alles begann in einer kleinen Garage in Rahden-Tonnenheide. Johann Fast baut Küchen, kauft Teile zu und arbeitet mit drei Holzarten. Mehr Wille als Fläche – aber die Richtung stimmt.",
      image: "/images/2025/11/Johann-Fast-1996.jpg",
    },
    {
      year: "2000",
      title: "Erste echte Produktionstiefe",
      body: "Mit der neuen Korpuspresse entstehen verleimte Schränke und erste Sondermöbel. Noch immer Küchenfokus, aber die Familie hilft mit – Peter und Andreas stehen schon mit in der Werkstatt.",
      image: "/images/2025/11/DSC_9938.jpg",
    },
    {
      year: "2001",
      title: "Der erste große Schritt",
      body: "Umzug in die Halle an der Von-dem-Bussche-Münch-Straße. 250 m², eigene Maschinen, CNC, Kantenmaschine. Ab jetzt entstehen auch Badmöbel, Garderoben und Einbauschränke.",
      image: "/images/2025/11/DSC_0001.jpg",
    },
    {
      year: "2005",
      title: "Ausbau der Technik",
      body: "Der Maschinenpark wächst weiter. Die Kantenmaschine wird erneuert, Prozesse werden sauberer und genauer. Erste Kunden merken: Hier entsteht mehr als Standard.",
      image: "/images/2025/11/DSC_9965.jpg",
    },
    {
      year: "2010",
      title: "Die nächste Generation steigt ein",
      body: "Peter und Andreas werden Teil des Unternehmens. Der Betrieb wächst, die Technik wird modernisiert, und aus Fast Küchen wird Fast Systemmöbel. Ein klarer Fokus auf Maßarbeit entsteht.",
      image: "/images/2025/11/DSC06340-scaled.jpg",
    },
    {
      year: "2011",
      title: "Ein Tischlermeister kommt ins Team",
      body: "Das Team wächst, ein Tischlermeister kommt an Bord. Ab jetzt wird jeder Auftrag nach höchsten handwerklichen Standards geplant und gebaut.",
      image: "/images/2025/11/DSC_9934.jpg",
    },
    {
      year: "2015",
      title: "Der große Umzug",
      body: "Wechsel in die Alte Waldstraße. 1.000 m² Produktion, 100 m² Ausstellung, neuer Betriebsleiter Vali. Mehr Platz, bessere Abläufe, stärkere Beratung – ein echter Wendepunkt.",
      image: "/images/2025/11/DSC06206-scaled.jpg",
    },
    {
      year: "2018",
      title: "Präzision mit neuer CNC",
      body: "Eine moderne Homag-CNC ergänzt die Fertigung. Komplexere Möbel, exaktere Passungen und schnellere Abläufe. Kunden aus Minden, Hille und Rahden profitieren direkt.",
      image: "/images/kuechen/kueche-grifflos-weiss-kochinsel-led-sockel.jpg",
      imageAlt: "Grifflose weiße Küche mit Kochinsel, Barhockern, zwei Backöfen in der Schrankwand und Licht im Sockel",
    },
    {
      year: "2023",
      title: "Nesting auf neuem Niveau",
      body: "Eine weitere Homag-Nesting-CNC kommt dazu. Mehr Automatisierung, weniger Fehler, schnellere Prototypen. Große Projekte lassen sich jetzt effizienter realisieren.",
      image: "/images/2025/11/DSC_9747.jpg",
    },
    {
      year: "2024",
      title: "Das Team wächst weiter",
      body: "Mit Marco (Tischler) und Madi (Monteur) wächst das Know-how. Mehr Hände, mehr Erfahrung, mehr Qualität – besonders bei großen Systemmöbel-Projekten.",
      image: "/images/kuechen/kueche-nach-mass-u-form-weiss-esstisch-eiche.jpg",
      imageAlt: "Weiße U-Küche mit Kochinsel, davor ein Esstisch aus Eiche unter Glaskugel-Pendelleuchten",
    },
    {
      year: "2025",
      title: "Ausbau Vertrieb & Produktion",
      body: "Ein neuer Vertriebsmitarbeiter kommt ins Team. Homag liefert eine Drillteq. Planung und Fertigung werden noch präziser – ein weiterer Schritt Richtung vollständiger Systemfertigung.",
      image: "/images/leitstellenmoebel/leitstellenmoebel-fertigung-bearbeitungszentrum-halle.jpg",
      imageAlt: "Bearbeitungszentrum in der Werkhalle von Fast Systemmöbel in Espelkamp",
    },
  ],
};

export const ueberWerkstattFilm = {
  eyebrow: "Aus unserer Werkstatt",
  heading: "So entsteht ein Möbel bei uns",
  body:
    "Ein kurzer Blick in unsere Fertigung in Espelkamp: Wir planen am Rechner, schneiden die Platten auf der CNC zu, setzen Beschläge und verleimen die Korpusse in der Presse. Alles unter einem Dach, mit unserem eigenen Team.",
  chapters: ["Planung", "Konstruktion am Rechner", "Zuschnitt an der CNC", "Beschläge und Bohrungen", "Korpusse in der Presse"],
  video: {
    src: "/videos/werkstatt-fast-systemmoebel-espelkamp.mp4",
    poster: "/videos/werkstatt-fast-systemmoebel-espelkamp.webp",
    label: "Werkstattfilm ohne Ton: Mitarbeiter von Fast Systemmöbel planen am Rechner, schneiden Platten auf der CNC zu, montieren Beschläge und verleimen Korpusse in der Presse",
    width: 1280,
    height: 720,
  },
};

export const ueberWofuer = {
  heading: "Wofür wir stehen",
  ctaLabel: "Unsere Leistungen",
  ctaHref: "/moebel-nach-mass/",
  image: "/images/2025/11/WhatsApp-Bild-2025-01-16-um-12.34.29_b25a14a5.jpg",
  imageAlt: "Ladeneinrichtung im Lebensmittelmarkt von Fast Systemmöbel",
  columns: [
    {
      title: "Möbel, die auf Ihren Alltag reagieren",
      body: "Uns interessiert nicht das perfekte Foto, sondern das perfekte Leben im Raum. Jede Küche, jeder Schrank, jedes Systemmöbel wird so geplant, dass es Ihre Gewohnheiten unterstützt. Viele unterschätzen, wie stark [gute Möbel nach Maß](/moebel-nach-mass/) den Alltag erleichtern – bis sie es selbst erleben.",
    },
    {
      title: "Planung ohne Umwege",
      body: "Wir sagen offen, was machbar ist, und was nicht. Keine halben Versprechen. Kein „mal sehen“. Durch digitale Planung, klare Zeichnungen und kurze Abstimmungen behalten Sie jederzeit den Überblick. Das schätzen besonders Privatkunden, die schon schlechte Erfahrungen mit chaotischen Projekten gemacht haben.",
    },
  ],
};

export const ueberLogos = [
  { src: "/images/2026/01/monolith-logo.png", alt: "Monolith" },
  { src: "/images/2026/01/CMC-Logo-100x50-1-2048x962-1.webp", alt: "CMC Engineering" },
  { src: "/images/2026/01/icon07_1.png", alt: "Mix Markt" },
  { src: "/images/2026/01/logo-elithera-e1724308171765.png", alt: "Elithera" },
  { src: "/images/2026/01/das-mauerwerk_logo.svg", alt: "Das Mauerwerk" },
];

export const ueberValues = {
  figure: "/images/2025/11/Freigestellt.png",
  figureAlt: "Andreas Fast, Tischlermeister bei Fast Systemmöbel",
  missionHeading: "Die Mission startet aus Espelkamp",
  ctaLabel: "Beispielprojekte",
  ctaHref: "/referenzen/",
  values: [
    {
      title: "Innovation",
      body: "Homag-Technik, digitale Planung und moderne Fertigungsprozesse sind Werkzeuge für uns. Innovativ heißt für uns: präziser, sauberer, reproduzierbare Qualität.",
    },
    {
      title: "Tradition",
      body: "Seit 30 Jahren entstehen bei Fast Systemmöbel Möbel aus Erfahrung, nicht aus Trends. Planung, Materialverständnis und saubere Ausführung sind in über 4.600 [realisierten Projekten](/referenzen/) gewachsen, nicht über Nacht. Wir wissen, warum die Möbel halten.",
    },
    {
      title: "Leidenschaft",
      body: "Leidenschaft zeigt sich nicht in großen Worten, sie scheint durch Details, die niemand sieht, aber spürt. Kanten, die stimmen, Lösungen, die funktionieren, und Möbel, die nach Jahrzehnten noch stehen.",
    },
  ],
};

export const ueberNavCards = [
  {
    heading: "Leistungen",
    href: "/moebel-nach-mass/",
    image: "/images/2025/11/DSC_9843.jpg",
    imageAlt: "Maßgefertigte Möbel von Fast Systemmöbel",
  },
  {
    heading: "Gewerbeeinrichtung",
    href: "/gewerbe/",
    image: "/images/2025/11/DSC07156-scaled.jpg",
    imageAlt: "Beratungsgespräch bei Fast Systemmöbel",
  },
  {
    heading: "Kontakt",
    href: "/kontakt/",
    image: "/images/2025/11/DSC_9965.jpg",
    imageAlt: "Werkstatt von Fast Systemmöbel",
  },
];

export const ueberFallbeispiel = {
  eyebrow: "Fallbeispiel",
  heading: "Einbauschrank in Espelkamp-Mittwald",
  image: "/images/2025/11/DSC07156-scaled.jpg",
  imageAlt: "Beratung zum Einbauschrank nach Maß",
  quote:
    "Eine Familie suchte Stauraum, ohne den Raum enger wirken zu lassen. Wir planten einen raumhohen Einbauschrank mit versteckten Fugen, Massivholzgriffen und integrierter Beleuchtung. Das Ergebnis: 40 % mehr Stauraum und ein ruhiger, klarer Raum – ein typisches Beispiel dafür, wie wir mit Maßarbeit echte Probleme lösen.",
};
