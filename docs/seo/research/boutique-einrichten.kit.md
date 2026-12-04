# Research-Kit: Boutique einrichten (/ladenbau/boutique-einrichten/)

## 1 · Wortzahl-Korridor → **1.300–1.700 W · Ziel ~1.500 W** (Produkt-DECKEL; SERP-Median 1.775 geschätzt, gleicher Seitentyp ~1.100–1.400) — normiert 2026-11-03 (Korridor-Politik), Orientierung, kein blockierendes Gate
Voller Slug: `/ladenbau/boutique-einrichten/` · Archetyp: **Produkt** (Cluster `ladenbau`) · Intent: **kommerziell** mit Info-Anteil (SERP gemischt).
- **Korridor-Politik (Ben, 2026-07-15) — normiert am 2026-11-03:** Grundregel Ziel ~1.800 W, Korridor 1.600–2.100, kurze dichte Chunks statt Wortmasse; Playbook-Defaults gelten als überschrieben. Für **Produkt-Seiten** wird der Korridor seit dem Küchen-Batch (kuechenzeile/kueche-mit-dachschraege, 08/2026) als **DECKEL** gelesen, zuletzt `waschmaschinenschrank-nach-mass` (1.300–1.700, Ziel ~1.500) und `nischenschrank-nach-mass` (1.200–1.600). Begründung hier: Ein Anheben auf 1.600+ läge über allen Anbieter-/Kategorieseiten mit gleichem Intent (mymodustore ~1.100, vrana.at ~1.300, shopdirect-Kategorie ~1.400).
- **Median-Regel geprüft:** Der Engine-Median 1.775 W ist **geschätzt** (`measured=false`, Google.de-SERP nicht abrufbar, Reihenfolge ungeprüft) und wird von **Gründer-Ratgebern mit anderem Intent** (selbststaendigkeit.de ~3.750, hausliebe.de ~3.400, various-shop ~2.750) nach oben gezogen. Maßgeblich ist der Median **gleichen Intents** (~1.300 W); der Boden 1.300 liegt nicht darunter. Die Ratgeber-Länge gehört dem Geschwister `ladeneinrichtung-planung`, nicht dieser Seite.
- **FAQ-Slots: 6** (Erfahrung Chef-Rot HWR 10-28: Produkt mit 8 FAQ ≈ 1.900 W). Tiefe kommt aus den drei Tabellen (§3 A/C/G), nicht aus Fließtext.
- **Writer-Hinweis (Zähl-Bias ~8 %):** Gegen das **ZIEL ~1.500 W** planen, **nicht** gegen den Boden 1.300 — die Zähl-Werkzeuge liegen ~8 % auseinander.

### SERP-Tiefe (Recherchebeleg der Engine, keine Schreibvorgabe)
- **Wie belastbar die Daten sind:** Die echte Google.de-SERP ließ sich nicht abrufen. Die Top 8 sind passende deutsche Treffer, ihre Reihenfolge ist nicht geprüft. Alle Wortzahlen sind geschätzt (`measured=false`). Deshalb keine Zahl aus dieser Tabelle in den Text übernehmen.
- **Der Median kommt von Ratgebern.** Lange Gründer-Ratgeber (selbststaendigkeit.de ca. 3.750 W, hausliebe.de ca. 3.400 W, various-shop ca. 2.750 W) ziehen ihn nach oben. Seiten mit **unserem Seitentyp** (Anbieter- oder Kategorieseite) liegen bei **ca. 1.100–1.400 W** (mymodustore 1.100, vrana.at 1.300, shopdirect-Kategorie 1.400). Die Gründer-Seiten bauen wir nicht nach.
- **Orientierung, kein Gate:** Die Seite ist fertig, wenn alle Fragen aus §3 beantwortet sind. Nach den Erfahrungen der letzten Läufe passen dafür **6 FAQ** (Produkt mit 8 FAQ ≈ 1.900 W, Chef-Risiko). Realistisch sind **ca. 1.300–1.700 W**.
- **Formate in der SERP:** nummerierte Tipps mit H3, Checklisten (z. B. 8 Punkte Umkleide), FAQ bei 6 von 8 Seiten (4–12 Fragen), Experten-Callouts. **Tabellen gibt es fast nirgends**, nur eine Produkttyp-Tabelle bei shopdirect. Unsere zwei bis drei Tabellen heben die Seite deshalb ab. Kein Featured Snippet nachweisbar.
- **Nachfrage:** `boutique einrichten` laut Ads SV 50, CPC 2,55 €, Portalanteil 0 % (signale.json, 2026-11-02). Die alte keyword-map nannte 200–400, das ist überholt. Wenig Volumen, aber hoher CPC: Wer so sucht, plant meist ein echtes Projekt.

## 2 · Intent & Job-to-be-done (was will der Nutzer sehen/tun)
- **Intent in der SERP:** gemischt, nämlich Gründer-Info („Boutique eröffnen") plus Anbieter- und Kategorieseiten. **Unsere Seite = Produkt mit kommerziellem Intent.** Info nur so weit, wie sie die Kaufentscheidung stützt. Gründungsfragen (Businessplan, Standort, Finanzierung, Marketing) gehören nicht auf die Seite.
- **JTBD:** Inhaberin oder Gründer einer Boutique will wissen, welche Möbel die Fläche braucht: Wand mit hängender Ware, Tische und Podeste, Anprobe, Kassen- und Packtheke, Nachschub-Stauraum. Außerdem: wie das auf eine kleine oder verwinkelte Fläche passt, wie es Kollektionswechsel mitmacht, was den Preis treibt und wer das in der Region baut. Am Ende steht das **kostenlose Aufmaß bzw. die Anfrage**.
- **Micro-Intents → Block:**
  1. „Welche Möbel braucht eine Boutique?" → Möbelbausteine-Tabelle (Varianten-Block)
  2. „Wie passt das auf meine kleine Fläche?" → Boutique-Zonen in 1 Block (hängend, liegend, Anprobe, Kasse, Nachschub)
  3. „Passt Maßarbeit in meinen Raum?" → Aufmaß-/Planungs-Tabelle **ohne Zahlenwerte** (Ersatz für die Maß-Tabelle, siehe §9)
  4. „Hält das Kollektionswechsel aus?" → Umbaubarkeit und wechselbare Warenträger
  5. „Licht, Spiegel, Markenbild?" → Shopkonzept aus einer Hand (Licht, Schaufenster, Visual Merchandising, Innenausbau, CI)
  6. „Was kostet das?" → Kostenfaktoren-Tabelle, boutique-spezifisch, **ohne Zahlen**
  7. „Wie läuft das ab, wie lange ist zu, wo baut ihr?" → Mini-Prozess, Termin nach Aufmaß und Freigabe, Umbau außerhalb der Öffnungszeiten, ca. 200 km
  8. „Wie frage ich an?" → starker CTA (Kontakt bzw. Aufmaß zuerst)
- **Vorgeschlagene Reihenfolge der Blöcke:** Intro-Direktantwort (40–60 W: Fast baut Boutique-Einrichtungen nach Maß im Meisterbetrieb in Espelkamp, kostenloses Aufmaß) → Möbelbausteine-Tabelle → Zonen auf kleiner Fläche (+ Ratgeber-Link) → Aufmaß-Tabelle → Kollektionswechsel → Licht/Schaufenster/CI → Material und PU-Kante → Kosten-H2 als Frage + Tabelle + **CTA 1** → 4-Schritt-Ablauf + Region → „Warum Fast" in 2–3 Sätzen + 1 Satz Filialfähigkeit → 6 FAQ → **Abschluss-CTA**.
- **CTA-Gewichtung:** Primär ist **Kontakt/Anfrage mit kostenlosem Aufmaß**: Laut kundenwissen ist die E-Mail das eigentliche Ziel, im Planer springen viele ab. Der Möbelplaner ist Pflichtlink, aber nur als **Vorbereitung** formulieren, nicht „plan es selbst". Telefon 05771 9138312 sichtbar.
- **Schema:** `Product` (z. B. name „Boutique-Einrichtung nach Maß", brand und manufacturer Fast) **ohne `offers`**, weil keine Preise belegbar sind. Dazu `FAQPage` (1:1 die 6 sichtbaren FAQ) und `BreadcrumbList` Fast › Gewerbe › Ladenbau › Boutique einrichten. Kein `aggregateRating`. `Service` nur ergänzend, Product führt.
- **Title-Richtung (≤ 60 Z.):** „Boutique einrichten: Ladenmöbel nach Maß aus Espelkamp". Die Kopfbegriffe „Ladeneinrichtung nach Maß" und „Ladenbau nach Maß" gehören dem Pillar und kommen nicht in Title oder H1.

## 3 · Nötige Antworten nach Leseraufgabe; Vergleichsseiten nur als interne Hinweise
**A · „Was braucht meine Boutique?"** Tabelle 1, Spalten: Baustein | Aufgabe in der Boutique | Was wir dafür planen
- **Wandsystem für hängende Ware** (Kleiderstangen, Fachböden, wechselbare Warenträger): Hauptpräsentation an der Wand. Die Positionen müssen sich bei Kollektionswechsel umstellen lassen.
- **Präsentationstische und Podeste** für gefaltete Ware und Accessoires im Mittelraum, auf Wunsch mit Stauraum darunter.
- **Accessoire-Präsentation / Vitrine** für Schmuck, Taschen, Schuhe (nur Möbelseite, keine Produktliste).
- **Umkleide / Anprobe:** blickdicht, solide, als Teil des Innenausbaus (Trennwände sind belegte Leistung). Spiegelflächen und Licht einplanen. Die Ausführung der Kabine wird in der 3D-Planung festgelegt, siehe Leerstelle §9.
- **Kleine Kassen- und Packtheke:** Kasse, Verpacken, Tüten und Nachschub darunter. Nur kurz behandeln, die Einzelmöbel-Tiefe gehört später `verkaufstheke-nach-mass`.
- **Schaufenster-Einbauten** (Podeste, Rückwände): Schaufenstergestaltung ist belegte Leistung.
- **Stauraum für Nachschub** auf kleiner Fläche (Unterbauten, rückwärtige Schränke).

**B · „Wie passt das auf wenig Fläche?"** Ein Block in Boutique-Logik: Eingang und Schaufenster → Wand mit hängender Ware als Blickfang → Mittelraum mit Tischen und Podesten → Anprobe → Kasse und Packen → Nachschub. Nur qualitativ beschreiben. **Keine** Prozent- oder Meterwerte aus der SERP (40 % Laufwege, Umkleiden 10–15 % der Fläche, Warenhöhe 1,20–1,60 m, 80–100 m²). Sie sind unbelegt und haben keine Allowlist-Quelle. Den **Planungsweg** (Bestandsaufnahme → Sortiment → Zonen → Laufweg → Zeitplan) **nicht** erklären, sondern auf den Ratgeber verlinken.

**C · „Passt Maßarbeit in meinen Raum?"** Tabelle 2, Ersatz für die Maß-Tabelle, **ohne Zahlen**. Spalten: Bereich | Was beim kostenlosen Aufmaß aufgenommen bzw. entschieden wird
- Wände: Länge, Höhe, Unebenheiten, Fenster, Heizkörper, Pfeiler → Wand zu Wand ohne Passleisten
- Anprobe: Ecke oder Nische, Deckenhöhe, Licht und Strom
- Kasse: Lage zum Eingang, Platz für Ihr Kassensystem
- Schaufenster: Tiefe der Nische, Rückwand offen oder geschlossen
- Mittelraum: Durchgänge zwischen Tischen
- Altbau oder verwinkelte Fläche: Maßanfertigung statt Systemraster
Das ist das stärkste Abgrenzungsmerkmal gegenüber Katalogware.

**D · „Hält das Kollektionswechsel aus?"** Saison- und Kollektionswechsel: umbaubar planen statt fest verbauen, wechselbare Warenträger, Stangen und Böden versetzbar. **Keine** Raster- oder System-Namen.

**E · „Licht, Spiegel, Markenbild?"** Lichtkonzept bzw. Beleuchtung, Schaufenstergestaltung, Visual Merchandising und baulicher Innenausbau (Boden, Wand, Decke, Trennwände) kommen **aus einer Hand** (belegt). Licht ist Teil des Konzepts, damit Textilfarben echt wirken. **Keine** Kelvin-, CRI- oder Lux-Werte (CRI 95+ ist die Aussage eines Wettbewerbers). CI des Kunden **und** eigene Gestaltungs- und Materialvorschläge.

**F · Material und Kante:** Massivholz und branchenübliche hochwertige Materialien, keine Holzarten. **PU-Kantenverleimung** an stark beanspruchten Stoßkanten (Theke, Tischkanten), fugenlos und feuchtigkeitsbeständig. Die Formulierung des Pillar-USP nicht übernehmen.

**G · „Was kostet das?"** H2 als Frage. Direktantwort: Preise sind individuell und entstehen aus Material, Umfang und Aufwand, ein Angebot folgt nach Aufmaß. Tabelle 3, Spalten: Kostenfaktor | Wovon er in der Boutique abhängt. Mögliche Zeilen: Wandmeter mit Warenträgern und Umbaubarkeit · Anzahl und Ausführung der Umkleiden · Größe und Stauraum der Kassen- und Packtheke · Tische, Podeste, Vitrinen · Licht, Schaufenster, Innenausbau · Oberflächen und Markenfarben · Montage außerhalb der Öffnungszeiten. **Nicht** die 6 Zeilen des Pillars kopieren.

**H · Ablauf und Region:** Beratung (Telefon oder vor Ort) → kostenloses Aufmaß → technische 3D-Planung und Freigabe → Fertigung in Espelkamp → Montage durch das eigene Team, auf Wunsch außerhalb der Öffnungszeiten. Verbindlicher Termin nach Aufmaß und Freigabe. Montage ca. 200 km um Espelkamp (OWL, Minden, Lübbecke, Osnabrück, Bielefeld), Lieferung deutschlandweit.

**I · Warum Fast (2–3 Sätze):** Meisterbetrieb, Eigenfertigung ohne Subunternehmer, ein Ansprechpartner vom Aufmaß bis zur Montage, Umbau bestehender Boutiquen ebenfalls möglich. Filialfähigkeit in 1 Satz (Link siehe §7).

**Vergleichsseiten (nur intern, nie nennen oder verlinken):** gruenderfreunde, shopdirect (Ratgeber + Kategorie), various-shop, selbststaendigkeit.de, hausliebe.de liefern Gründer-Tipp-Formate. Die Kostenlisten und Flächenkennzahlen daraus **nicht übernehmen**. mymodustore und vrana.at (Anbieter-Branchenseiten Mode) sind das Vergleichsformat: Benefit-Blöcke, Wandsysteme, Umkleide, Licht, FAQ 5, Referenzen. Wir schlagen sie mit Tabellen, Aufmaß-Praxis und regionaler Eigenfertigung.

## 4 · Begriffe und Entitäten als Recherchehinweise; keine Pflichtliste zum Abhaken
- **Natürlich einbauen:** Boutique einrichten · Ladeneinrichtung Bekleidung / Modegeschäft · Warenpräsentation · Kleiderstangen bzw. „Kleiderständer nach Maß" · Wandsystem/Wandregal · Umkleidekabine/Anprobe · Kassen- bzw. Packtheke („Kassentresen" höchstens 1×) · Maßanfertigung/Sonderanfertigung · Ladenkonzept/Shopkonzept · Schaufenster · Lichtkonzept · Kundenführung · Accessoire-Präsentation · Präsentationstisch/Podest · Verkaufsfläche · Tischlerei/Meisterbetrieb · Concept Store · Spiegel(-flächen) · Sitzgelegenheit an der Anprobe (nur als planbares Element) · Markenauftritt/CI.
- **Aus der keyword-map:** Boutique Möbel Holz · Modegeschäft Einrichtung individuell · Kleiderständer maßgefertigt · Shopeinrichtung Boutique · Accessoire-Präsentation Laden.
- **Entitäten:** Fast Systemmöbel · Espelkamp · Ostwestfalen-Lippe (OWL) · Möbelplaner · PU-Kantenverleimung · 3D-Planung · Boutique/Modegeschäft.
- **Nur als Frage aufgreifen, nie mit Zahl:** „Kosten pro Quadratmeter" (qualitativ über Faktoren beantworten).
- **Nicht verwenden:** Textilwirtschaft-Benchmark ca. 444 €/m² (Preis) · Shopify · Lang Ladenbau / MIP (Wettbewerber) · Schaufensterpuppen, Kleiderbügel, Kassensysteme, Musik, Duft als Fast-Leistung (Fast baut sie nicht und verkauft sie nicht) · Brandschutzklassen (nicht belegt).

## 5 · Offene Nutzerfragen, soweit sie nach dem Haupttext noch eine Antwort brauchen
**6 FAQ.** Alle sind boutique-spezifisch und doppeln weder die Tabellen noch die 16 Pillar-FAQ. Gesperrt sind die Pillar-Fragen: Kosten, Dauer, Branchen, CI, Umbau des Bestands, Liefergebiet, Einzelstücke, Systemregal-Vergleich.
1. **Lässt sich die Einrichtung für jede neue Kollektion umstellen?** → umbaubar geplant, Warenträger, Stangen und Böden versetzbar. Keine Systemnamen oder Rastermaße.
2. **Wann sollte ich Sie anfragen, wenn die Boutique erst eröffnet?** → Beratung per Telefon jederzeit. Das Aufmaß braucht die feste Fläche. Termin nach Aufmaß und Freigabe, keine Wochenzahl.
3. **Meine Fläche ist klein oder verwinkelt (Altbau, Pfeiler, Schaufensternische). Lohnt sich Maßanfertigung trotzdem?** → kostenloses Aufmaß, Wand zu Wand ohne Passleisten, jede Nische wird genutzt. Keine Relation wie „günstiger als".
4. **Planen Sie das Licht für Ware, Spiegel und Anprobe mit?** → ja, das Lichtkonzept ist Teil des Shopkonzepts aus einer Hand. Keine Leuchtmittel- oder Hersteller-Angaben.
5. **Wohin mit Nachschub, Tüten und Kartons, wenn es kein Lager gibt?** → Stauraum in Kassen- und Packtheke, Unterbauten und rückwärtigen Schränken, als Möglichkeit formuliert („lässt sich einplanen").
6. **Können Sie eine Umkleide oder den Kassenplatz barrierefrei planen?** → auf Anfrage. Für öffentlich zugängliche Verkaufsstätten gilt DIN 18040-1 als Planungsgrundlage, Beleg siehe §7b. Keine Maße nennen.
- **Reserve, falls eine Frage fällt:** „Was sollte ich zum ersten Gespräch mitbringen?" → Grundriss oder Fotos, Sortiment, ungefährer Kollektionsrhythmus. Als Hilfe formulieren, nicht als Pflicht.

## 6 · Gaps & unser Winkel (wo Fast überholt) + Negativ-Abgrenzung lt. Playbook
**Lücken der Konkurrenz → unser Winkel:**
- **Keine Praxis zu Aufmaß, Fertigung und Montage** → die Aufmaß-Tabelle und der 4-Schritt-Ablauf aus dem eigenen Betrieb.
- **Keine Tabellen** → Möbelbausteine, Aufmaß und Kostenfaktoren jeweils als Tabelle (AEO-tauglich).
- **Kein Holzhandwerk und keine Kantenqualität** → Eigenfertigung in Espelkamp, PU-Kante an Stoßkanten, fugenlos und feuchtigkeitsbeständig.
- **Kein regionaler Bezug** → Meisterbetrieb in OWL, eigenes Montageteam, ca. 200 km, Lieferung bundesweit.
- **Kollektionswechsel kaum behandelt** → umbaubar statt fest, als Kernnutzen für Mode.
- **Generisch „Ladeneinrichtung"** → der Branchenblick Mode: Ware hängt und liegt, Anprobe, kleine Kasse, wenig Lager.
- **Shopkonzept aus einer Hand** (Möbel + Innenausbau + Licht + Schaufenster + Visual Merchandising) statt Katalogmöbel plus drei Gewerke.
- **Umbau im laufenden Betrieb bzw. außerhalb der Öffnungszeiten:** relevant für bestehende Boutiquen.
- Kostenpreise je Möbelbaustein **nicht** als Lücke füllen. Preise sind gesperrt, die Antwort läuft nur über Faktoren.

**Negativ-Abgrenzung** (Playbook §11 + Cluster-Map):
- **Nicht Pillar:** keine Ladenbau-Gesamtschau, kein Branchen-Grid, keine große Vergleichstabelle Maß/System/Möbelhaus, kein USP-Roman, keine Wiederholung von Pillar-Kosten-Tabelle, PU-USP-Text oder Firmengeschichte.
- **Nicht Ratgeber `ladeneinrichtung-planung`:** kein Planungsweg Schritt für Schritt, keine Zeitplan- oder Methodik-Erklärung, nur verlinken.
- **Nicht `verkaufstheke-nach-mass` oder `ladenregale-nach-mass`:** Theke und Regal nur als Baustein im Boutique-Kontext, keine Einzelmöbel-Specs.
- **Nicht `/serienmoebel/`:** Filiale höchstens 1 Satz.
- **Kein Lebensmittel-Ladenbau.** MixMarkt höchstens als Beleg „komplette Ladeneinrichtung" und klar als Lebensmittelmarkt benannt.
- **Keine Gründungsberatung:** Sortiment, Standort, Miete, Businessplan, Förderung, Marketing.
- **Keine Referenz-Story und kein Werkstatt-Porträt:** höchstens 1 Praxis-Detail.
- **Nicht Gastro:** keine Bar- oder Thekenbrücke von dieser Seite aus.

## 7 · Interne Links (rein/raus, Anker) lt. internal-linking.md — PFLICHT bei Produkt/Ratgeber/Artikel: ≥ 1 gebautes Geschwister (gleicher Cluster) im Fließtext verlinken UND in ≥ 1 indexierter Geschwister-Seite einen Rücklink einplanen (Quelle + Anker nennen; Budget der Quelle prüfen, bei vollem Budget eine Karte/einen schwächeren Link tauschen)
**Stand master:** Unter `/ladenbau/` ist **kein Kind gebaut** (`src/app/(site)/ladenbau/` enthält nur `page.tsx`, in `PAGES` gibt es keinen Ladenbau-Knoten mit `parent: "/ladenbau/"`). Das einzige mögliche Geschwister ist **`/ladenbau/ladeneinrichtung-planung/`**, das im selben Batch ein Kit bekommt.

**Registrierung:** In `linking-rules.ts` `{ slug: "/ladenbau/boutique-einrichten/", type: "product", silo: "ladenbau", audience: "gewerbe", parent: "/ladenbau/", built: true, contentModule: "boutique-einrichten" }` eintragen, plus `sitemap.ts`. Neues `ANCHORS`-Set:
- exact: „Boutique einrichten"
- partial: „Boutique-Einrichtung nach Maß", „Ladeneinrichtung für Modegeschäfte"
- brand: „Boutique-Einrichtung von Fast Systemmöbel"
- descriptive: „Einrichtung für Boutique und Mode", „was eine Boutique an Möbeln braucht"

**Ausgehend** (Budget Produkt **max 7** verschiedene Ziele, ≥ 2 Inline-Marker):
1. ↑ `/ladenbau/`: Breadcrumb + 1 Inline-Link, z. B. im Shopkonzept- oder „Warum Fast"-Block. Anker: „Ladeneinrichtung vom Tischler" oder „unsere Ladenbau-Leistungen". Exakt „Ladenbau nach Maß" höchstens 1×.
2. `/kontakt/` (Pflicht): „Boutique-Einrichtung anfragen", „kostenloses Aufmaß vereinbaren" (CTA 1 nach der Kosten-Tabelle + Abschluss-CTA).
3. `/moebelplaner/` (Pflicht): „im Möbelplaner erste Ideen vorbereiten". **Keine** Kleiderstangen, Umkleiden oder Boutique-Planung im Planer versprechen (siehe §9).
4. **Geschwister:** `/ladenbau/ladeneinrichtung-planung/` **nur wenn gebaut**, im Zonen-Block B. Anker beschreibend: „Ladeneinrichtung Schritt für Schritt planen" oder „der Planungsweg für Ihre Ladeneinrichtung". Ist es nicht gebaut, gibt es **keinen** Link (kein toter Link); die Geschwister-Pflicht entfällt dann automatisch.
5. Optional `/referenzen/` (SOLL Social Proof): nur mit ehrlichem Anker („unsere Ladenbau-Projekte"), ohne Boutique-Andeutung.
6. **`/serienmoebel/` vorerst NICHT verlinken.** kundenwissen will den Link „Ladeneinrichtung in Serie", aber ladenbau ↔ serienmoebel hat keine `BRIDGE`. Der Link gäbe eine Cross-Silo-Warnung (`isCrossSilo`, BRIDGES gelten nur für exakte Seitenpaare), und auch der Pillar verlinkt `/serienmoebel/` bisher nicht. Filialfähigkeit daher nur als Text in 1 Satz. Linken erst, wenn Ben eine Brücke freigibt (§9).
7. Optional 1 externer Beleg (§7b), zählt mit ins Budget.
- Nicht verlinken: `verkaufstheke-nach-mass`, `ladenregale-nach-mass` (Backlog, nicht gebaut), `/gastronomieeinrichtung/` (die Brücke gilt nur Pillar ↔ Pillar), Privat-Silo.
→ Ergebnis: 4–6 von 7 Zielen.

**Eingehend** (`MIN_INBOUND.product = 3`):
1. **`/ladenbau/` Pillar (MUSS `own-cluster-spokes`, sonst Audit-Fehler):** In `ladenSegments` die Kachel „Einzelhandel & Boutique" (`SegmentCards` rendert Inline-Marker) um 1 Satz mit Link ergänzen, z. B. „[Boutique einrichten](/ladenbau/boutique-einrichten/)" (Cluster-Map: „Kachel = 1 Satz + Link nach unten"). Optional zusätzlich in der Typische-Kachel „Umkleide & Anprobe" (`MnmTypische` rendert Marker, zählt aber als dieselbe Quellseite). Den Code-Kommentar über `ladenSegments` („BEWUSST OHNE Links") präzisieren: Er meint Links auf Geschwister-Cluster, Links auf eigene Kinder sind erlaubt. **Budget Pillar:** heute ca. 5 verschiedene Ziele (`/gewerbe/`, `/referenzen/`, `/gastronomieeinrichtung/`, `/kontakt/`, `/moebelplaner/`) von 10. Boutique und Planung passen, kein Tausch nötig. Pillar-Text sonst **nicht** vertiefen.
2. **Geschwister-Rücklink:** `/ladenbau/ladeneinrichtung-planung/` → hierher, im Zonen- oder Sortiment-Block als Branchenbeispiel. Anker: „Einrichtung für Boutique und Mode" oder „Boutique einrichten". Budget der Quelle beim Bau prüfen (Ratgeber 6–8); bei vollem Budget einen schwächeren Link tauschen, nie Parent, Planer oder Kontakt. Batch-Regel: Der Rücklink gehört ins Paket der **später** gebauten Seite, Commits strikt nacheinander je Seite, Änderungen an gemeinsamen Dateien erst nach dem Chef-Urteil.
3. **Dritte Quelle:** `/kontakt/` (Konversion, neutral, kein Silo-Problem), nur mit einer natürlichen FAQ (Präzedenzfall waschmaschinenschrank). Nicht `/gewerbe/`: Hub → Produkt löst eine `skip-hub-level`-Warnung aus. Nicht `/referenzen/`: kein Boutique-Projekt. Findet sich keine natürliche Stelle, die MIN_INBOUND-Warnung bewusst stehen lassen und dokumentieren (wie bei HWR).
- Vor dem PR: `npm run audit:links` muss 0 Fehler zeigen.

## 7b · Belege (Outbound): Norm-/Vorschrift-/Messwert-Angaben mit max. 2 Links je Seite NUR auf Quellen der EXTERNAL_SOURCE_ALLOWLIST (src/lib/seo/linking-rules.ts: gesetze-im-internet.de, baua.de, dguv.de, eur-lex.europa.eu, rki.de, bundesgesundheitsministerium.de, amk.de, amk-ratgeber-kueche.de, verbraucherzentrale.de, nullbarriere.de); Ankertext = Name der Quelle; nie Hersteller/Wettbewerber; nichts erfinden; kostenpflichtige Normen (DIN/EN/ISO) als Text ohne Link
- **Standard: 0 externe Links.** Die Seite enthält keine Norm- oder Messwert-Aussagen, und die SERP-Kennzahlen werden nicht genutzt.
- **Optional, genau 1 Link, nur wenn FAQ 6 oder ein Satz Barrierefreiheit anspricht:** `https://nullbarriere.de/din18040-1.htm`, Anker „DIN 18040-1 (nullbarriere.de)". Am 2026-11-03 geprüft: Die Seite behandelt DIN 18040-1 für öffentlich zugängliche Gebäude und zählt „Verkaufs-, Gast- und Beherbergungsstätten" dazu. Sie nennt **keine** Umkleidekabinen-Maße für Läden, **keine** Kassen bzw. Tresen und **nicht** 150 × 150 cm. Also nur den Geltungsbereich als Planungsgrundlage belegen, **keine Maße zitieren**.
- **Nicht belegen bzw. weglassen:** Brandschutz (keine Allowlist-Quelle geprüft, Fast-Leistung unbelegt). ASR-Verkehrswegbreiten (gelten für Beschäftigte, keine Kundenlaufwege). CRI- und Kelvin-Werte. SERP-Faustregeln (40 % Laufwege, 10–15 % Umkleide, 1,20–1,60 m).

## 8 · Do-NOT-claim-Liste (❌ aus FACTS.md, konkret für dieses Thema)
- **Keine Preise, Spannen, „ab"-Werte, €/m²** (auch nicht „Einrichtung 3.000–10.000 €", „10.000–30.000 €", Textilwirtschaft 444 €/m²). **Keine Relationen** („Maß lohnt sich ab …", „günstiger als Katalog"). Die Preis-Ausnahme des Planers gilt nur für den Dachschrägen-Schrank. Schema ohne `offers`.
- **Keine Projektdauer oder Lieferzeit in Wochen**, keine Schließtage. Stattdessen „verbindlicher Termin nach Aufmaß und Freigabe".
- **Kein Boutique- oder Mode-Referenzprojekt, keine erfundenen Boutique- oder Händlernamen**, keine Kundenzahlen „aus der Mode". MixMarkt ist nur Lebensmittel. **Arminia** (Spielerkabine bzw. Logen-Theke) nicht als Umkleide- oder Anprobe-Beleg für Boutiquen verwenden.
- **Keine Garantie-Zahl**, kein „5 Jahre Garantie". Nur gesetzliche Gewährleistung, und die nicht als Werbe-Claim.
- **Kein „Meisterbetrieb seit <Jahr>"**, kein „25+ Jahre", kein „12+ Mitarbeiter". Gründung 1996 in **Rahden-Tonnenheide**, nicht Espelkamp.
- **Kein „wasserfest"**, kein Tauchtest. PU-Kante nur als „fugenlos, feuchtigkeitsbeständig".
- **Keine Holzarten** (Eiche, Nussbaum …), keine Beschlag-, Platten-, Leuchten- oder Kleiderstangen-Hersteller, keine Systemnamen oder Rastermaße. Keine Metallbau-Aussage zu Kleiderstangen.
- **Keine erfundenen Maße:** Kabinengröße, Gangbreite, Warenhöhe, Thekentiefe, Raumhöhe.
- **Keine Licht-Specs** (Kelvin, CRI, Lux, LED-Fabrikat).
- **Keine Finanzierung oder Leasing** (Gewerbe).
- **Kein Musterversand, keine Dekorproben, kein Showroom.** Die „Ausstellung rund 100 m²" nur im FACTS-Wortlaut, für Boutique nicht nötig.
- **Keine bundesweite Montage.** Montage, Aufmaß (kostenlos) und Einbau im Umkreis von ca. 200 km um Espelkamp, Lieferung deutschlandweit.
- **Kein FSC/PEFC, keine „regionale Holzherkunft".**
- **Nicht als Fast-Leistung:** Schaufensterpuppen, Kassensysteme bzw. -hardware, Spiegel-Lieferung als eigenes Produkt, Musik- oder Duftkonzept, Brandschutz-Zertifizierung, Gründungs- oder Standortberatung.
- **Möbelplaner:** keine Boutique-Elemente (Kleiderstangen, Umkleide, Ladenmöbel) im Planer versprechen, kein „plan es selbst".

## 9 · Offene Punkte / Wissenslücken (was NUR der Kunde weiß; IMMER inkl. Geo-Reichweite „bundesweit oder montage-gebunden?"). Wird NICHT beim Kunden erfragt, sondern vor dem Schreiben gegen FACTS.md + den Antwort-Fundus des Mandanten aufgelöst; alles Unbelegte bleibt Leerstelle und wird nicht behauptet.

### 9a · Beantwortet (gegen kundenwissen.md + FACTS.md aufgelöst, 2026-11-03)
- **Geo-Reichweite (Pflicht) — montage-gebunden:** Kostenloses Aufmaß, Montage und Umbau mit eigenem Team **nur im Umkreis von ~200 km um Espelkamp** (nennbar: OWL, Espelkamp, Minden, Lübbecke, Osnabrück, Bielefeld), **Lieferung deutschlandweit**, **keine** bundesweite Montage. Im Ablauf-Block (§3 H) und im Abschluss-CTA nennen. Quelle: kundenwissen.md § Ladenbau / Einzelhandel + § Geo & Service; FACTS § Geo-Reichweite je Leistung; ladenbau.kit.md §10 Nr. 1.
- **Boutique/Mode als bediente Branche:** ja (Branchen-Liste Ladenbau). Darf als Leistung stehen, **ohne** Projekt-Beleg. Quelle: kundenwissen.md § Ladenbau (§10 Nr. 5); live `ladenbau.ts` Branchenkachel „Einzelhandel & Boutique".
- **Leistungstiefe „aus einer Hand":** Beratung/3D-Planung + Möbel/Einbauten + baulicher Innenausbau (Boden, Wand, Decke, **Trennwände** → trägt die Umkleide als Einbau) + Lichtkonzept + Schaufenstergestaltung + Visual Merchandising (§3 E). Quelle: kundenwissen.md § Ladenbau (§10 Nr. 2).
- **Umkleiden/Anprobe, Vitrinen, Präsentationsmöbel, rückwärtiger Stauraum** als Ladenbau-Bausteine: live auf dem Pillar als Fast-Leistung genannt (`ladenbau.ts` „Vitrinen & Präsentationsmöbel", „Umkleidekabinen und Anprobebereiche, blickdicht und solide gebaut", „Rückwärtige Schränke sowie Lager- und Stauraumlösungen"). Funktion ja, Ausführung siehe 9b.
- **Corporate Design:** Kunden-CI **und** eigene Gestaltungs-/Materialvorschläge (§3 E). Quelle: kundenwissen.md § Ladenbau (§10 Nr. 4).
- **Umbau bestehender Boutiquen:** ja, auf Wunsch im laufenden Betrieb bzw. außerhalb der Öffnungszeiten (§3 H/I). Quelle: kundenwissen.md § Ladenbau (§10 Nr. 6).
- **Filiale/Serie:** ja, ein Satz ohne Stückzahl (§3 I). Link siehe 9b Nr. 7. Quelle: kundenwissen.md § Ladenbau (§10 Nr. 3).
- **Preise:** strikt individuell — Kostenfaktoren-Tabelle **ohne** Zahlen, Spannen, „ab"-Werte, €/m², Relationen; Schema ohne `offers`. Quelle: FACTS § Preise; kundenwissen.md § Preise & Termine.
- **Termin:** keine Wochenzahl, „verbindlicher Termin nach Aufmaß und Freigabe" (FAQ 2). Quelle: kundenwissen.md § Preise & Termine + § Ladenbau (§10 Nr. 7).
- **Prozess/Beratungswege:** Telefon oder vor Ort → kostenloses Aufmaß → 3D-Planung + Freigabe → Fertigung Espelkamp → Montage eigenes Team. Kein Showroom-Claim. Quelle: FACTS § Prozess/Service; kundenwissen.md § Leistungsumfang.
- **Material/Kante:** Massivholz + branchenübliche hochwertige Materialien; PU-Kante „fugenlos, feuchtigkeitsbeständig" an Theke/Tischkanten, nie „wasserfest", keine Holzarten. Quelle: FACTS § Fertigung, Material & Qualität; kundenwissen.md § Belege.
- **Möbelplaner:** nur als Vorbereitung der persönlichen Planung, primäres Ziel bleibt die Anfrage über das Kontaktformular. Quelle: kundenwissen.md § Möbelplaner & Conversion.
- **Finanzierung/Leasing:** nein (Gewerbe). Musterversand/Dekorproben: nein. Quelle: FACTS; kundenwissen.md § Preise & Termine + § Leistungsumfang.
- **Barrierefreiheit:** barrierefreie Lösungen grundsätzlich ja, im Gewerbe „auf Anfrage planbar" (FAQ 6), keine Maße. Quelle: kundenwissen.md § Leistungsumfang.

### 9b · Leerstelle — nicht behaupten (je Leerstelle eine Writer-Anweisung; im REVIEW.md unter »Offene Fakten (nicht behauptet)«)
1. **Boutique-/Mode-Referenzprojekt:** keins freigegeben (einzige Ladenbau-Referenz = MixMarkt Espelkamp, Lebensmittel). → **Keine** Projekt-Story, keine Boutique-Namen, kein „wir haben schon viele Boutiquen…"; Experience nur über die Aufmaß-Praxis (§3 C). MixMarkt höchstens als „komplette Ladeneinrichtung" und klar als Lebensmittelmarkt benannt.
2. **Bilder:** kein Boutique-/Mode-Motiv im Repo; alle 16 Fotos in `public/images/ladenbau/` sind Lebensmittel und je 1× auf dem Pillar (grep 2026-11-03), bilder.md Regel 1 + 3. → **Kein** Lebensmittel-Foto mit Boutique-Alt-Text; Seite ohne Foto oder mit neuem Motiv von Ben (im REVIEW.md unter „Offene Fakten" vermerken). `MnmWarum` rendert `object-fit: fill` (Seitenverhältnis prüfen, falls doch ein Bild kommt).
3. **Umkleide-Ausführung** (Tür oder Vorhang, Maße, Lüftung, Sitz, Haken): unbelegt. → **Kein WIE**: „Ausführung legen wir in der 3D-Planung mit Ihnen fest"; nur Funktion (blickdicht, solide).
4. **Kleiderstangen/Warenträger:** Material, System, Tragfähigkeit, Metallbau unbelegt. → Nur Funktion (versetzbar, wechselbar, umbaubar), keine Specs, Systemnamen, Rastermaße oder Hersteller.
5. **Spiegel:** ob Fast Spiegel liefert/einbaut, unbelegt. → „Spiegelflächen einplanen", nie „wir liefern Spiegel".
6. **Licht-Specs** (Kelvin, CRI, Lux, Leuchten-Fabrikat): unbelegt. → Licht nur als Teil des Shopkonzepts (9a); keine Werte, keine Fabrikate.
7. **Link `/serienmoebel/`:** kundenwissen sagt „verlinken", `BRIDGES` (linking-rules.ts) kennt kein Paar ladenbau ↔ serienmoebel → Cross-Silo-Warnung; auch der Pillar verlinkt `/serienmoebel/` nicht (grep 2026-11-03). → Filialfähigkeit als **Text ohne Link**; die Brücke ist Bens Entscheidung (im REVIEW.md als offenen Punkt führen).
8. **Möbelplaner für Ladenmöbel:** kundenwissen nennt Schränke, Küche, Bad, Wohnmöbel; der Pillar (`ladenbau.ts:378`, FAQ `:505`) verspricht „Theke, Regale". → Hier nur „erste Ideen vorbereiten", **keine** Kleiderstangen/Umkleiden/Ladenmöbel im Planer; Pillar-Widerspruch steht als Befund `pillar-moebelplaner-ladenmoebel` in befunde.yml, auf dieser Seite nicht wiederholen.
9. **Barrierefreie Maße** für Umkleide/Kasse: unbelegt (nullbarriere.de nennt laut Engine-Prüfung keine Umkleide-/Kassenmaße für Läden). → FAQ 6 nur „auf Anfrage planbar" + optional DIN 18040-1 als Geltungsbereich (§7b), **keine** Maße.
10. **Brandschutz, Materialklassen:** unbelegt. → Thema weglassen.
11. **Rückbau bei Mietende, Übernahme der Einrichtung in eine neue Fläche:** unbelegt. → Nicht behaupten.
12. **Maß-Tabelle (Playbook-Pflicht Produkt) vs. „keine Maße erfinden":** → Aufmaß-/Planungs-Tabelle **ohne Zahlenwerte** (§3 C); im REVIEW.md für das Maß-Gate begründen.

**Offene Leerstellen: 12.** Geo-Frage aufgelöst (montage-gebunden ~200 km, Lieferung deutschlandweit).

### 9c · Sperr-Regeln für den Writer (aus den Chef-Rot-Läufen 10-28/29 abgeleitet)
- **Abgrenzung zum Ratgeber:** §3 B beschreibt die **Boutique-Zonen als Raumbild** (was wo steht), nicht als Planungsreihenfolge. Keine Schritt-Nummerierung, kein Zeitplan — das gehört `ladeneinrichtung-planung`.
- **Kollektionswechsel konsistent:** Wenn §3 D „umbaubar statt fest" sagt, darf kein anderer Abschnitt (Material, FAQ 1, Kosten-Tabelle) feste/verleimte Wandsysteme als Standard darstellen. „Umbaubarkeit" ist in der Kosten-Tabelle ein Faktor, kein Preisaufschlag mit Relation.
- **Kein WIE bei Leerstellen** (9b Nr. 3–6, 9–10): Umkleide-Bauart, Stangen-System, Spiegel, Licht-Werte — nur Funktion bzw. „legen wir in der 3D-Planung fest".
- **Keine Wiederholung über Abschnitte:** Was die drei Tabellen (§3 A/C/G) tragen, kommt nicht als FAQ; die 6 FAQ in §5 sind dafür vorab bereinigt.

## 10 · Authoring-Briefing 2026-11-25 (W48, Orchestrator — gilt vor §1–§9, wo es abweicht)
**Neue Fakten seit dem Kit (FACTS.md, Kunde über Max 2026-11-24):**
- Kostenloses Aufmaß gilt **ausdrücklich auch für Gewerbe-Projekte** im ganzen Montagegebiet.
- **Montage bei Gewerbe-Projekten über 200 km hinaus: individuell nach Projekt** → „weiter entfernte Projekte nach Absprache", nie als feste Zusage. Formulierung: „Montage mit eigenem Team im Umkreis von rund 200 km um Espelkamp, weiter entfernte Projekte nach Absprache, Lieferung deutschlandweit".
- Ansprechpartner für Anfragen: Andreas Fast (Tischlermeister, Vertrieb und Projektleitung); Rückmeldung am selben oder nächsten Werktag. Steht schon im Anfrageblock (`LeistungAnfrage variante="gewerbe"`), im Fließtext nicht wiederholen.
- Für Gewerbe weiterhin **keine Preiszahl** (die Küchen-Ausnahme gilt nicht).

**Struktur-Entscheidungen (Scaffold, Vorlage `bueroschraenke-nach-mass`):**
- Abschnitte: Hero · IntroStats · Anfrageblock · SpecTable „Möbelbausteine" (§3 A) · SegmentCards „Zonen auf kleiner Fläche" (§3 B, Raumbild, keine Schrittfolge) · SpecTable „Aufmaß ohne Zahlen" (§3 C) · UspHighlight „Kollektionswechsel" (§3 D) · SegmentCards „Licht, Schaufenster, Material" (§3 E + F) · ProcessSteps (§3 H, 5 Schritte) · SpecTable „Kostenfaktoren" (§3 G) · Testimonials · Streifen · FAQ (6).
- **Möbelplaner:** Die Gewerbe-Produktseiten führen `mustExempt: ["/moebelplaner/"]` (Planer deckt keine Ladenmöbel, kundenwissen § Möbelplaner). → **Kein Möbelplaner-Link** auf dieser Seite. Primärer CTA = Anfrageblock (#anfrage) + /kontakt/.
- **Geschwister-Link:** Paket 1 des Batches → in der Engine-Copy KEIN Link auf `/ladenbau/ladeneinrichtung-planung/` (Batch-Reihenfolge, audit:links muss in jedem Zwischenzustand grün sein; der Link wird im Paket der Planungsseite nachgetragen). Den Planungsweg trotzdem nicht erklären (§9c).
- **Up-Link Pillar:** 1 Inline-Link `/ladenbau/` (Anker „Ladeneinrichtung vom Tischler" oder „unsere Ladenbau-Leistungen"), dazu Breadcrumb.
- **Schema:** Service + BreadcrumbList + FAQPage + ItemList wie die Gewerbe-Schwesterseiten (kein Product ohne offers).
- Textdichte: Vorlage `bueroschraenke-nach-mass` ist die Obergrenze (prop-laengen.mjs, +10 %, nie > 70 W je Prop). Karten-Bodies ≤ ~35 W, FAQ-Antworten ≤ ~55 W, Hero-Intro ≤ ~45 W, Tabellenzellen kurz (≤ ~20 W).

## 10b · Retry-Briefing 2026-12-02 (W49, Orchestrator — gilt vor §1–§10, wo es abweicht)
**Ausgangslage:** Lauf 2026-11-25 (wf_9691ebb4-519) Code-Gates grün, Chefredakteur rot mit 2 Blockern. Das Modul `src/lib/content/boutique-einrichten.ts` ist mit der Lauf-1-Copy plus allen Chef-Fixes vorbefüllt und bereits auf die prop-laengen-Grenzen der Vorlage `bueroschraenke-nach-mass` gekürzt. **Auftrag: diese Fassung glätten, nicht neu erfinden.** Struktur, Keys und Links bleiben.

**Neue Fakten seit §10 (FACTS 2026-11-25, Kunde über Max) — ersetzen §8/§9a/§10 zur Geo-Reichweite:**
- Montage **deutschlandweit auf Anfrage** mit eigenem Montageteam, für Privat und Gewerbe. **Keine Kilometerzahl, kein „Umkreis von 200 km“, kein „weiter entfernt nach Absprache“ mehr.** Lieferung bundesweit. Schema areaServed = Land DE.
- Der IntroStats-Zähler zeigt deshalb **72K+ gefertigte Einzelteile** (FACTS-belegt, wie die Gewerbe-Schwesterseiten), nicht mehr „200 km“.

**Gesperrte Stellen (Chef-Blocker 2026-11-25, NICHT zurückschreiben):**
1. `boutiqueIntroStats.col2Body`: Der Filial-Satz sagt nur „fertigen wir die Einrichtung noch einmal“ — **keine Zusage, sie am Filialort einzubauen**, keine Stückzahl.
2. `boutiqueKonzept.segments[0]` („Umbaubar für jede Kollektion“): **kein Satz wie „Neu bauen müssen wir dafür nichts“** oder andere absolute Zusagen zum Stangen-/Warenträger-System (Leerstelle §9b Nr. 4). Wer umstellt, bleibt offen bzw. ist die Inhaberin (konsistent mit FAQ 1).
3. „kostenlos“ höchstens 5× auf der Seite (Meta, Hero, Aufmaß-Intro, Schritt 2 Titel + Link). Nicht in Tabellenkopf, Kosten-Intro oder FAQ ergänzen.
4. **FAQ = genau 5 Items** (der 6. Slot blieb in Lauf 1 leer, bewusst so). Keine Frage zu Themen, die die drei Tabellen tragen.
5. Kein Satz „ob und wann wir einbauen, klären wir im ersten Gespräch“ — kollidiert mit Schritt 3 („verbindlicher Termin nach Freigabe“).

**Links (fest im Modul, Anker nicht ändern):**
- ↑ `/ladenbau/` in `boutiqueKonzept.segments[2]` (Anker „unsere Ladenbau-Leistungen“) + Breadcrumb.
- ↔ Geschwister `/ladenbau/ladeneinrichtung-planung/` (seit 2026-11 live) im `boutiqueZonen.intro` (Anker „Ratgeber zur Ladenplanung“). Den Planungsweg selbst NICHT erklären (§9c).
- `/kontakt/` in Schritt 2 („kostenloses Aufmaß vereinbaren“). **Kein** Möbelplaner-Link (mustExempt).

**Harte Längen (prop-laengen gegen bueroschraenke-nach-mass, Exit ≠ 0 = Gate rot):** col1Body ≤ 22 W · col2Body ≤ 26 W · col3Body ≤ 24 W · Prozess-description ≤ 28 W · FAQ-Antwort ≤ 40 W · Karten-Body ≤ 58 W · Intro ≤ 44 W. Die vorbefüllten Werte halten diese Grenzen schon ein; beim Glätten nicht verlängern.
