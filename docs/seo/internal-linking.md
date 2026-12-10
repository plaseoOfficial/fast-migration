# Internal Linking — Silo Model & Backlog

> **Read this whenever you add or finish a page.** We launch *clean*: no dead
> links. Links that can't be wired yet (target page not built) live in the
> **Backlog** below. When a new page appears, wire every backlog link whose
> target now exists — in **both** directions — and add new pending links for the
> new page's still-missing targets.
>
> Source of the full model: `~/Downloads/Fast Systemmöbel - Website Planung - 07 Interne Verlinkung.csv`.
>
> **Machine-readable + automated:** the model is encoded in
> [`src/lib/seo/linking-rules.ts`](../../src/lib/seo/linking-rules.ts) (page graph, MUSS/SOLL/DARF-NICHT,
> anchor sets, budgets). Run **`npm run audit:links`** to audit the real link graph against it, or use the
> **`intern-verlinkung`** agent to control, insert and monitor links + find anchors. When a page ships,
> flip its node to `built: true` in `linking-rules.ts` so the audit auto-resolves newly unblocked links.

## URL architecture (flat silos)

Old `/leistungen/*` URLs are retired (308 redirects in `next.config.ts`).

```
/                         Homepage (authority distributor)
├─ /moebel-nach-mass/     Pillar-Hub (Privat)
│   └─ /kuechen-nach-mass/   Cluster-Pillar ✓ built
│       └─ (product / ratgeber / cluster-article pages — planned)
├─ /gewerbe/              Pillar-Hub (Gewerbe)
│   ├─ /ladenbau/                 Cluster-Pillar ✓ built (flat URL; parent = /gewerbe/)
│   ├─ /bueroeinrichtung/         Cluster-Pillar ✓ built (flat URL)
│   ├─ /gastronomieeinrichtung/   Cluster-Pillar ✓ built (flat URL)
│   ├─ /serienmoebel/             Cluster-Pillar ✓ built (flat URL)
│   ├─ /leitstellenmoebel/        Cluster-Pillar ✓ built (flat URL, Silo „leitstellen“, ohne Möbelplaner)
│   └─ /praxiseinrichtung/        Cluster-Pillar ✓ built (flat URL)
├─ /moebelplaner/         Conversion landing page
├─ /kontakt/              Conversion
└─ /ueber-uns/            Brand/authority page (E-E-A-T; links out to both hubs)
```

> Gewerbe clusters use **flat URLs** (`/bueroeinrichtung/`, not `/gewerbe/bueroeinrichtung/`),
> matching the flat-IA relaunch. They are clusters of the Gewerbe hub by topic, not by URL nesting.

**Built today (Stand 2026-10-04; Quelle der Wahrheit ist `PAGES` in `linking-rules.ts`, `built: true`):** `/`, `/moebel-nach-mass/`, `/kuechen-nach-mass/` (+ `kueche-planen/`, `kuechenzeile-nach-mass/`, `kueche-mit-dachschraege/`), `/einbauschraenke-nach-mass/` (+ `einbauschrank-dachschraege/`, `schrank-unter-treppe/`, `kleiderschrank-nach-mass/`, `garderobe-nach-mass/`, `nischenschrank-nach-mass/`, `begehbarer-kleiderschrank-nach-mass/`, Kosten-Ratgeber `einbauschrank-kosten/`), `/badmoebel-nach-mass/` (+ `waschtisch-nach-mass/`, `waschtischunterschrank-nach-mass/`, `badschrank-nach-mass/`), `/wohnmoebel-nach-mass/` (+ `regal-nach-mass/`, `buecherregal-nach-mass/`, `wohnwand-nach-mass/`, `raumteiler-nach-mass/`), `/hauswirtschaftsraum/` (+ `waschmaschinenschrank-nach-mass/`, Ratgeber `planen/`), `/gewerbe/`, `/ladenbau/`, `/bueroeinrichtung/` (+ `bueroplanung/`, `bueromoebel-nach-mass/`), `/gastronomieeinrichtung/`, `/serienmoebel/`, `/praxiseinrichtung/`, `/moebelplaner/`, `/kontakt/`, `/ueber-uns/`, `/referenzen/`, Legal. Ratgeber-Artikel unter `/ratgeber/<slug>/` (Index `/ratgeber/` geparkt): `/ratgeber/holzarten-materialien-moebel/`.

## Rules (condensed)

- **Click-depth ≤ 3.** Hub → Cluster → Product. Each child links **up** to its direct parent (breadcrumb + 1 contextual in-content link).
- **Silo integrity.** Privat silos don't link to Gewerbe silos (and vice versa), except hub↔hub (Ebene 0–1). A Cluster-Pillar must not link to another silo's clusters.
- **Contextual > boilerplate.** Kontextuelle In-Body-Links statt Link-Gräber; die konkrete Mindestzahl ist **pro Seitentyp** als `minInlineLinks` festgelegt (Hub/Cluster/Ratgeber ≥ 3 · Produkt/Artikel/Brand ≥ 2 · Homepage ≥ 2 · Conversion ≥ 1 · Legal 0 — siehe Inline-Content-Links unten), nicht als pauschale Zahl. Footer = Pillar-Hubs + Conversion + Brand-Menü (Home/Über uns/Referenzen) + Legal — **keine** Cluster-/Produkt-Tiefenlinks (no link-graves; Entscheidung 2026-07-14, siehe `FOOTER_ALLOWED_TYPES`).
- **Inline-Content-Links (Pflicht seit 2026-07).** Kontextuelle Links stehen als
  Marker direkt in der Copy der Content-Module: `[Anker](/ziel/)` — gerendert via
  `renderInlineLinks()` (`src/lib/inline-links`), geprüft via `minInlineLinks` in
  `linking-rules.ts` (Hub/Cluster/Ratgeber ≥ 3 · Produkt/Artikel/Brand ≥ 2 ·
  Homepage ≥ 2 · Conversion ≥ 1). Anker aus den `ANCHORS`-Sets rotieren
  (exact/partial/brand/descriptive). Neue Seiten liefern ihre Inline-Links im
  Content-Modul direkt mit — `npm run audit:links` bricht sonst. *Randfall:* Der
  `minInlineLinks`-Check greift nur bei Seiten mit `contentModule` (bzw.
  extrahierten ausgehenden Links) — der `hasModule`-Gate im Audit. Eine neue Seite
  ohne registriertes Content-Modul rutscht am Gate vorbei; darum wird jede Seite in
  `linking-rules.ts` mit ihrem `contentModule` registriert (siehe Page Recipe).
- **Brücken (seit 2026-10-04).** Manche Themen gehören echt zu zwei Silos: Theke (Ladenbau ↔ Gastronomie), Empfang (Praxis ↔ Büro), Hotel/Objekt (Serienmöbel ↔ Gastronomie), gleiche Arbeitsplätze in Serie (Serienmöbel ↔ Leitstellenmöbel), Dachschräge (Dachschrägen-Schrank ↔ Küche mit Dachschräge), Küche/Vorrat (Küchen ↔ Hauswirtschaftsraum). Diese Paare stehen als `BRIDGES` in `linking-rules.ts` und dürfen sich in beide Richtungen verlinken, höchstens `MAX_BRIDGES_PER_PAGE` (2) je Seite. Jede andere Cross-Silo-Verbindung warnt weiter; eine neue Brücke braucht ein gemeinsames Thema, nicht nur Nachbarschaft.
- **Eingehende Links (seit 2026-10-04).** Jede Cluster-, Produkt- und Ratgeberseite wird von mindestens `MIN_INBOUND` (3) verschiedenen Seiten im Inhalt verlinkt; Menü, Footer und Breadcrumb zählen nicht. Neue Seite ⇒ 2–3 bestehende, thematisch passende Seiten verlinken sie (nicht nur Hub und Batch-Geschwister).
- **Linktext und Ziel (seit 2026-10-04).** Der Linktext nennt das Ziel. „Mehr Infos hier“ und andere Anker nur aus Füllwörtern warnen (`GENERIC_WORDS`). Ein Anker, der zu einer gebauten Unterseite passt, aber auf deren Hub zeigt („Badmöbel nach Maß“ → `/moebel-nach-mass/`), warnt als `ziel-zu-allgemein`.
- **Anchor diversity.** Vary anchors: exact ("Küchen nach Maß"), partial ("maßgefertigte Küche"), brand+keyword, descriptive, max ~10% generic. Exact-match anchor to one URL: max 2–3× per page.
- **Conversion targets.** Every strong page links to `/moebelplaner/` and `/kontakt/`. Dofollow internal links only.
- **Max body links:** Hub 10–12 · Cluster-Pillar 8–10 · Product 5–7 · Conversion 3–5. Breadcrumbs und `tel:`/`mailto:` zählen nicht; externe Beleg-Links zählen mit (sie geben Linkkraft ab) und haben zusätzlich ihre eigene Grenze von 2 je Seite. Eigenes Budget je Seite nur mit Begründung über `PageNode.maxBodyLinks` (z. B. `/referenzen/` 14).
- **Geschwister-Pflicht (seit 2026-10, Audit-Fehler bei Produktseiten).** Jede Produktseite verlinkt **≥ 1 gebautes Geschwister** (gleicher `parent`) im Inhalt (`must: sibling-spokes`, `min: 1`) und wird von **≥ 1 Geschwister** zurückverlinkt (`inbound`-Fehler). Ratgeber/Artikel folgen derselben Regel redaktionell (Playbook), das Audit erzwingt sie dort nicht. **Beidseitig:** Beim Bau einer neuen Seite wird im selben PR in **≥ 1 indexierter Geschwister-Seite** ein Rücklink eingetragen. Vorher das Body-Link-Budget der Quelle prüfen — ist es voll, eine schwächere Karte/einen schwächeren Link **tauschen**, nie Pflichtlinks (Parent, Möbelplaner, Kontakt) entfernen. Ohne gebautes Geschwister entfällt die Pflicht automatisch.
- **Eingehende Inhaltslinks:** Schwelle und Zählweise siehe oben (`MIN_INBOUND` = 3, Unterschreitung = Warnung). Zusätzlich **Fehler**, wenn eine Produktseite keinen Rücklink von einem gebauten Geschwister hat.
- **Generische Anker:** siehe „Linktext und Ziel“ oben (`GENERIC_WORDS`, Warnung `anker-generisch` je Link); zusätzlich Anteil exakter `GENERIC_ANCHORS` > 10 % je Seite = Warnung.
- **Ebenensprung-Ausnahme:** Links zwischen Geschwistern (gleicher `parent`, z. B. Ratgeber-Artikel → Produkt im selben Cluster) gelten nicht als `skip-hub-level`.

## Belege (Outbound)

Externe Links aus dem **Inhalt** (Content-Module) sind Belege, keine Deko. Social-Profile, Google Maps und der externe Möbelplaner sind Chrome (Header/Footer/Komponenten) und fallen nicht unter diese Regel; Rechtsseiten-Links in `page.tsx` ebenso nicht.

- **Wann:** nur für Norm-, Vorschrift- oder Messwert-Angaben.
- **Wohin:** nur Hosts aus `EXTERNAL_SOURCE_ALLOWLIST` (`linking-rules.ts`): gesetze-im-internet.de, baua.de, publikationen.dguv.de, dguv.de, eur-lex.europa.eu, rki.de, bundesgesundheitsministerium.de, amk.de, amk-ratgeber-kueche.de, verbraucherzentrale.de, nullbarriere.de — inkl. Subdomains. Anderer Host = **Fehler** (`extern`).
- **Wie viele:** max. **2 je Seite** (`MAX_EXTERNAL_PER_PAGE`), mehr = Warnung.
- **Anker = Name der Quelle** (z. B. „ASR A1.2", „DGUV Information 215-410"); nie Hersteller/Wettbewerber; nichts erfinden; kostenpflichtige Normen (DIN/EN/ISO) als Text ohne Link.
- `docs/seo/link-audit.json` führt alle externen Inhaltslinks je Seite unter `external.pages` (mit `allowed`-Urteil).

## Gate

**`pnpm run audit:links` ist Pflicht vor jedem PR** (0 Fehler). Es läuft in `npm run check` und in CI (`.github/workflows/ci.yml`, nach dem Typecheck). Rot = nicht mergen.

## Backlog — pending internal links (blocked until target exists)

| From (page) | Should link to | Type | Blocked until |
|---|---|---|---|
| `/kuechen-nach-mass/` | `/kuechen-nach-mass/kueche-nach-mass-kosten/` | MUSS (cost ratgeber) | Kosten-Ratgeber built |
| `/kuechen-nach-mass/` | `/kuechen-nach-mass/l-kueche-nach-mass/`, Kochinsel nach Maß (Küchenzeile + Dachschräge sind gebaut und verlinkt) | MUSS (spokes) | Product pages built |
| `/kuechen-nach-mass/` | `/kuechen-nach-mass/tischlerkueche-vs-kuechenstudio/` (Küche planen ist gebaut und verlinkt) | SOLL (cluster articles) | Articles built |
| `/kuechen-nach-mass/` | `/ablauf-massanfertigung/` | SOLL (trust) | Page built |
| `/kuechen-nach-mass/` (FaqSection) + `/moebel-nach-mass/`, `/gewerbe/`, `/moebelplaner/` | `/faq/` ("Zum FAQ", currently `#`) | SOLL | `/faq/` built |
| `/badmoebel-nach-mass/` | restliche Produkt-Kinder (`.../spiegelschrank-nach-mass/`, `.../badmoebel-massivholz/`; Waschtisch, Waschtischunterschrank und Badschrank sind gebaut und verlinkt) | MUSS (cluster→spokes) | spoke pages built |
| `/badmoebel-nach-mass/` | Ratgeber-Kinder (`.../badmoebel-nach-mass-kosten/`, `.../badmoebel-fuer-kleine-baeder/`) | MUSS/SOLL (cost/ratgeber) | ratgeber built |
| `/badmoebel-nach-mass/` | `/ablauf-massanfertigung/`, `/liefergebiet-montage/` | SOLL (trust) | pages built |
| `/moebelplaner/`, `/kontakt/` | `/ablauf-massanfertigung/`, `/liefergebiet-montage/` | MUSS | pages built |
| `/ueber-uns/` (UeberNavCards "FAQ" card, currently `#`) | `/faq/` | SOLL | `/faq/` built |
| Gewerbe clusters (`/bueroeinrichtung/`, `/gastronomieeinrichtung/`, `/serienmoebel/`, `/praxiseinrichtung/`) | their product / ratgeber spokes (e.g. Konferenztisch, Empfangstresen, …) | MUSS (cluster→product) | spoke pages built |
| Gewerbe clusters (FaqSection "Zum FAQ", currently `#`) | `/faq/` | SOLL | `/faq/` built |
| Gewerbe clusters | `/ablauf-massanfertigung/`, `/liefergebiet-montage/` | SOLL (trust) | pages built |
| City pages (`/einsatzgebiete/*` or flat city×service) | relevant clusters | new silo | city pages migrated/built |
| `/ratgeber/holzarten-materialien-moebel/` (Breadcrumb „Ratgeber", heute nur Text) | `/ratgeber/` | MUSS (parent, Breadcrumb + Up-Link) | Ratgeber-Index gebaut (geparkt bis 5+ Artikel live) |
| `/ladenbau/ladeneinrichtung-planung/` (FAQ „Worauf kommt es je nach Branche an?“, Satz Mode) ↔ `/ladenbau/boutique-einrichten/` (Zonen-Block) + `/ladenbau/` (Kachel „Einzelhandel & Boutique“) | `/ladenbau/boutique-einrichten/`; Rücklink Anker „Ladeneinrichtung Schritt für Schritt planen“ | MUSS (Geschwister, Cluster-Map-Paar) + MUSS `own-cluster-spokes` | Boutique-Seite gebaut |
| `/ratgeber/holzarten-materialien-moebel/` (FAQ „Holz im Bad", Anker „Badmöbel vom Tischler") | `/badmoebel-nach-mass/badmoebel-massivholz/` statt `/badmoebel-nach-mass/`; Rücklink Anker „Badmöbel aus Massivholz" | SOLL (Material-Deep-Dive) | Badmöbel-Massivholz-Seite gebaut |

### ⚠️ Interim retargets — REVERT when the real target page ships

These links point at a *built but not ideal* page to avoid dead `#` links at launch.
When the proper target page is built, repoint them (and drop this row):

| Where (file · field) | Currently (interim) | Repoint to when built |
|---|---|---|
| `moebel-nach-mass.ts` · `mnmWeitereCards` "Raumkonzepte" | `/moebelplaner/` | a `/raumkonzepte/` (or room-concept) page |
| `moebel-nach-mass.ts` · `mnmWeitereCards` "Fertigung" | `/ueber-uns/` | `/ablauf-massanfertigung/` |
| `moebel-nach-mass.ts` · `mnmWeitereCards` "Montage" | `/kontakt/` | `/liefergebiet-montage/` |

## Done (wired)

### `/ladenbau/ladeneinrichtung-planung/` launch (2026-11-25)

- **Erstes Kind unter `/ladenbau/`: Ratgeber (cluster-article)**, Route im Cluster laut keyword-map (wie `kueche-planen`);
  `built: true` + `contentModule` + `ANCHORS`-Set; `sitemap.ts` (0.7). `mustExempt: ["/moebelplaner/"]` wie die übrigen
  Gewerbe-Seiten (der Planer deckt keine Ladenmöbel ab, kundenwissen § Möbelplaner).
- **Eingehend (3 Inhaltsquellen):** `/ladenbau/` (FAQ „Kann ich meine Ladeneinrichtung vorab selbst planen?“, exact
  „Ladeneinrichtung planen“, MUSS `own-cluster-spokes`) · `/kontakt/` (FAQ „Was sollte ich für das Gespräch vorbereiten?“,
  „Ratgeber zur Ladenplanung“, Budget 4/5) · `/moebelplaner/` (FAQ „Welche Möbel kann ich im Planer konfigurieren?“,
  Satz zu Ladenmöbeln, Budget 5/5).
- **Ausgehend (4 von 6):** ↑ `/ladenbau/` (Breadcrumb + Rollen-Tabelle + Werkstatt-Einschub) · `/kontakt/` (FAQ 1) ·
  Belege Arbeitsstättenverordnung (gesetze-im-internet.de) + DIN 18040-1 (nullbarriere.de). Kein Geschwister gebaut ⇒
  keine Geschwister-Pflicht. `/ladenbau/boutique-einrichten/` (Authoring 2026-11-25 rot) siehe Backlog.

### `/einbauschraenke-nach-mass/begehbarer-kleiderschrank-nach-mass/` launch (2026-11)

- **Produkt-Kind unter `/einbauschraenke-nach-mass/`**, `built: true` + `contentModule` + `ANCHORS`-Set; `sitemap.ts` (0.7). Einziges Zuhause des Themas: `/ratgeber/begehbaren-kleiderschrank-planen/` leitet jetzt per 301 hierher (`next.config.ts`, INTERIM aufgelöst).
- **Eingehend (3 Inhaltsquellen):** `/einbauschraenke-nach-mass/` (Kachel „Begehbare Ankleide", „begehbaren Ankleide nach Maß", MUSS `own-cluster-spokes`; Hub-Budget per `maxBodyLinks: 11` begründet angehoben, weil der MUSS jedes gebaute Kind verlangt) · `/einbauschraenke-nach-mass/kleiderschrank-nach-mass/` (`klVarianten.intro`, „begehbaren Kleiderschrank nach Maß", Geschwister-Rücklink; Budget-Tausch: „Kniestockschrank nach Maß" im selben Satz ist jetzt reiner Text) · `/einbauschraenke-nach-mass/einbauschrank-kosten/` (FAQ „begehbare Ankleide", „Schrankraum nach Maß").
- **Ausgehend (7 von 7):** ↑ `/einbauschraenke-nach-mass/` (Breadcrumb + IntroStats) · Geschwister `einbauschrank-dachschraege/` (Form „Unter der Dachschräge"), `kleiderschrank-nach-mass/` (Zonen-Intro), Kosten-Ratgeber (Kostentabelle) · `/moebelplaner/` · `/kontakt/` · Beleg DIN 18040-2 (nullbarriere.de). Nischenschrank bewusst nicht verlinkt (Budget voll, kein Paar in der Cluster-Map). `/einbauschrank-dachschraege/` als weitere Quelle verworfen (Budget 7/7 voll).

### `/einbauschraenke-nach-mass/nischenschrank-nach-mass/` launch (2026-11)

- **Produkt-Kind unter `/einbauschraenke-nach-mass/`**, `built: true` + `contentModule` + `ANCHORS`-Set; `sitemap.ts` (0.7). `/wohnmoebel-nach-mass/einbauschrank-wohnzimmer-nach-mass/` leitet jetzt per 301 hierher (`next.config.ts`, INTERIM aufgelöst).
- **Eingehend (3 Inhaltsquellen):** `/einbauschraenke-nach-mass/` (Kachel „Einbauschrank für Nischen", exact „Nischenschrank nach Maß", MUSS `own-cluster-spokes`) · `/einbauschraenke-nach-mass/einbauschrank-kosten/` (FAQ „Nische", „Einbauschrank für die Nische", Geschwister-Rücklink; Budget des Ratgebers per `maxBodyLinks: 10` begründet angehoben) · `/einbauschraenke-nach-mass/garderobe-nach-mass/` (Karte „Nische im Eingang", „Schrank für die Nische nach Maß"; Budget-Tausch: der Dachschrägen-Link in der Karte „Dachschräge im Flur" ist jetzt reiner Text).
- **Ausgehend (7 von 7):** ↑ `/einbauschraenke-nach-mass/` (Breadcrumb + IntroStats) · Geschwister `kleiderschrank-nach-mass/` (Varianten-Intro), `einbauschrank-dachschraege/` (Karte „Nische unter der Schräge"), Kosten-Ratgeber (Kostentabelle) · `/moebelplaner/` · `/kontakt/` · Beleg Verbraucherzentrale (Heizkosten-Tipps). `/referenzen/` (SOLL) bleibt offen, kein Nischen-Projekt und Budget voll.

### `/einbauschraenke-nach-mass/einbauschrank-kosten/` launch (2026-11)

- **Kosten-Ratgeber (`ratgeber-pillar`) unter `/einbauschraenke-nach-mass/`**, Route laut keyword-map (nicht `/ratgeber/<slug>/`); `built: true` + `contentModule` + `ANCHORS`-Set; `sitemap.ts` (0.7). Einziges Zuhause des Keywords „Einbauschrank Kosten": `/ratgeber/massmoebel-kosten-schrank/` leitet jetzt per 301 hierher (`next.config.ts`, INTERIM aufgelöst).
- **Eingehend (3 Inhaltsquellen):** `/einbauschraenke-nach-mass/` (`einbauWarum2`, „Ratgeber zu den Einbauschrank-Kosten", MUSS `own-ratgeber`) · `/einbauschraenke-nach-mass/einbauschrank-dachschraege/` (`dachPreisFaktoren.intro`, „Kosten für einen Einbauschrank", Budget 6/7) · `/einbauschraenke-nach-mass/schrank-unter-treppe/` (FAQ „Was kostet ein Schrank unter der Treppe?", „was ein Einbauschrank nach Maß kostet", Budget 7/7).
- **Ausgehend (8 von 8):** ↑ `/einbauschraenke-nach-mass/` (Breadcrumb + Tabelle D) · Geschwister je Einbausituation: `kleiderschrank-nach-mass/`, `garderobe-nach-mass/`, `einbauschrank-dachschraege/` (auch im Laufmeter-Block), `schrank-unter-treppe/` · `/moebelplaner/` (Spar-Hebel) · `/kontakt/` (Planer-Block + FAQ-CTA) · Beleg § 35a EStG (gesetze-im-internet.de).
- **Backlog:** Nischenschrank (FAQ „Nische") und begehbarer Kleiderschrank (FAQ „begehbare Ankleide") beim Bau beidseitig verdrahten; das Budget ist dann voll, `maxBodyLinks` mit Begründung anheben (Cluster-Map: der Ratgeber verlinkt je Einbausituation zurück).

### `/bueroeinrichtung/konferenzraum-einrichten/` launch (2026-11)

- **Ratgeber (cluster-article) unter `/bueroeinrichtung/`**, Route im Cluster laut keyword-map (wie `kueche-planen`); `built: true` + `contentModule` + `ANCHORS`-Set; `sitemap.ts` (0.7).
- **Eingehend (4 Inhaltsquellen):** `/bueroeinrichtung/` (Karte „Konferenz- & Besprechungstische nach Maß", MUSS `own-cluster-spokes`; Budget-Tausch: der Pillar-Link auf DGUV 215-443 ist jetzt reiner Text, der Beleg steht auf dem Ratgeber) · `/bueroeinrichtung/bueromoebel-nach-mass/` (FAQ „Kann ich Kabel und Technik …", Anker „Besprechungsraum einrichten", Budget 7/7) · `/bueroeinrichtung/bueroschraenke-nach-mass/` (Bauform-Karte „Halbhoher Aktenschrank", Budget 7/7) · `/referenzen/` (Karte „Konferenzraum mit Tisch nach Maß", vorher → bueroplanung; behebt den anker-relevanz-Hinweis). ~~Sobald `/bueroeinrichtung/konferenztisch-nach-mass/` gebaut ist, die Referenzkarte dorthin umstellen (genaueres Ziel) und Ratgeber ↔ Produkt beidseitig verlinken.~~ Erledigt mit dem Launch des Konferenztischs (2026-12, siehe unten).
- **Ausgehend (6 von 6):** ↑ `/bueroeinrichtung/` (Breadcrumb + Karten-Intro „Wann lohnt sich …") · Geschwister `/bueroeinrichtung/bueroplanung/` (Schritt 1) + `/bueroeinrichtung/bueroschraenke-nach-mass/` (Schritt 7) · `/kontakt/` (weicher CTA) · Belege DGUV 215-441 + DGUV 215-443. Kein `/moebelplaner/` (SOLL; der Planer deckt Büro/Konferenztisch nicht ab, Kit §7).

### `/bueroeinrichtung/konferenztisch-nach-mass/` launch (2026-12)

- **Produkt-Kind unter `/bueroeinrichtung/`**, `built: true` + `contentModule` + `ANCHORS`-Set; `mustExempt: ["/moebelplaner/"]` (der Live-Planer hat keinen Tisch); `sitemap.ts` (0.7). Nicht in Nav/Footer (wie die Geschwister).
- **Eingehend (4 Inhaltsquellen):** `/bueroeinrichtung/` (Karte „Konferenz- & Besprechungstische nach Maß", Anker „Konferenztische nach Maß", MUSS `own-cluster-spokes`; der Ratgeber-Link in derselben Karte bleibt) · `/bueroeinrichtung/konferenzraum-einrichten/` (Intro „Wann lohnt sich ein Konferenztisch nach Maß?", Anker „Konferenztisch nach Maß"; dafür entfällt dort der Intro-Link auf `/bueroeinrichtung/`, den Aufwärtslink trägt die Breadcrumb, Budget bleibt 6/6) · `/bueroeinrichtung/bueromoebel-nach-mass/` (FAQ „Kann ich Kabel und Technik …" ergänzt, Anker „Besprechungstisch nach Maß") · `/referenzen/` (Karte „Konferenzraum mit Tisch nach Maß", vorher → Ratgeber; genaueres Ziel).
- **Ausgehend (5 Inhaltslinks + FAQ-CTA):** ↑ `/bueroeinrichtung/` (IntroStats, Anker „Büroeinrichtung nach Maß") · Geschwister `/bueroeinrichtung/konferenzraum-einrichten/` (Maß-Tabelle, Anker „Konferenzraum planen") + `/bueroeinrichtung/bueroschraenke-nach-mass/` (Technik-Block, Anker „Stauraum fürs Büro nach Maß") · `/referenzen/` (IntroStats, SOLL) · `/kontakt/` (FAQ-CTA) · Beleg DGUV 215-441.

### `/bueroeinrichtung/bueroschraenke-nach-mass/` launch (2026-11)

- **Produkt-Kind unter `/bueroeinrichtung/`**, `built: true` + `contentModule` + `ANCHORS`-Set; `sitemap.ts` (0.7). Nicht in Nav/Footer (wie die Geschwister).
- **Eingehend (3 Inhaltsquellen):** `/bueroeinrichtung/` (Karte „Aktenschränke & Stauraum nach Maß", MUSS `own-cluster-spokes`, Pillar-Budget damit 10/10 voll) · `/bueroeinrichtung/bueromoebel-nach-mass/` (Karte „Aktenschrank und Büroschrank", Geschwister-Rücklink) · `/referenzen/` (Karte „Sideboard-Stauraum in Betonoptik", vorher → bueromoebel; Titel um „Stauraum" ergänzt, behebt den anker-relevanz-Hinweis).
- **Ausgehend (6 von 7):** ↑ `/bueroeinrichtung/` (Breadcrumb + IntroStats) · Geschwister `/bueroeinrichtung/bueromoebel-nach-mass/` (Bauform-Karte) + `/bueroeinrichtung/bueroplanung/` (Prozessschritt 1) · `/moebelplaner/` · `/kontakt/` · Beleg EUR-Lex (Art. 32 DSGVO). Platz 7 ist für den Rücklink aus dem Ratgeber `/bueroeinrichtung/konferenzraum-einrichten/` reserviert; `/referenzen/` (SOLL) bleibt deshalb offen.

### `/ratgeber/holzarten-materialien-moebel/` launch (2026-11)

- **Erster Ratgeber-Artikel unter `/ratgeber/<slug>/`** (Strategie v2 §6): `type: "ratgeber-pillar"`,
  `silo: "ratgeber"`, `audience: "neutral"`, `parent: "/ratgeber/"` (Index als `built: false` im Graph,
  Parent-MUSS läuft als Backlog). `ANCHORS`-Set + `sitemap.ts` (prio 0.6). Breadcrumb „Ratgeber" ohne Link.
- **Ausgehend:** `/moebel-nach-mass/`, `/kuechen-nach-mass/`, `/einbauschraenke-nach-mass/kleiderschrank-nach-mass/`,
  `/wohnmoebel-nach-mass/buecherregal-nach-mass/`, `/badmoebel-nach-mass/`, `/moebelplaner/`, `/kontakt/`
  + 1 Beleg auf eur-lex (Verordnung (EU) 2023/1464). Kein Geschwister gebaut ⇒ keine Geschwister-Pflicht.
- **Eingehend (MIN_INBOUND 3):** `/badmoebel-nach-mass/` (FAQ Feuchtraum-Material, „Vergleich von Massivholz,
  MDF und Spanplatte") · `/wohnmoebel-nach-mass/buecherregal-nach-mass/` (UspHighlight Material, „Massivholz, MDF
  oder beschichteten Platten") · `/einbauschraenke-nach-mass/kleiderschrank-nach-mass/` (FAQ Materialien,
  „Ratgeber Holzarten und Materialien").

### `/hauswirtschaftsraum/planen/` launch (2026-11-12)

- **Ratgeber (cluster-article) unter `/hauswirtschaftsraum/`**, `built: true` + `contentModule: "planen"` +
  `ANCHORS`-Set; `sitemap.ts` (0.7). Pillar-Anker „Hauswirtschaftsraum planen und einrichten“ in
  „Hauswirtschaftsraum komplett einrichten“ umbenannt (passte zum Ratgeber, zeigte aber auf den Hub).
- **Eingehend (4 Inhaltsquellen):** `/hauswirtschaftsraum/` (FAQ „Welche Anschlüsse …“, MUSS `own-cluster-spokes`) ·
  `/hauswirtschaftsraum/waschmaschinenschrank-nach-mass/` (IntroStats `col1Body`, Geschwister-Rücklink) ·
  `/moebelplaner/` (FAQ „Welche Möbel kann ich im Planer konfigurieren?“) · `/kontakt/` (FAQ „Was sollte ich für das
  Gespräch vorbereiten?“).
- **Ausgehend (6 von 6):** ↑ `/hauswirtschaftsraum/` (Breadcrumb + Schritt 6 + Werkstatt-Block) · ↔
  `/hauswirtschaftsraum/waschmaschinenschrank-nach-mass/` (FAQ „Darf der Trockner auf die Waschmaschine?“) ·
  `/moebelplaner/` · `/kontakt/` · Belege § 2 WoFlV (gesetze-im-internet.de) + Verbraucherzentrale.
- **Backlog:** Vorratsschrank (Zone Vorrat), Besenschrank (Zone Reinigung), HWR-Schrank (Schritt 6) beim Bau
  beidseitig mit dem Ratgeber verdrahten (Rücklink „Hauswirtschaftsraum planen“). Budget des Ratgebers ist voll
  (6/6), also dann einen schwächeren Link tauschen.

### `/hauswirtschaftsraum/waschmaschinenschrank-nach-mass/` launch (2026-10-29)

- **Produkt-Kind unter `/hauswirtschaftsraum/`** (erstes gebautes HWR-Kind), `built: true` + `contentModule` + `ANCHORS`-Set; `sitemap.ts` (0.7).
- **Eingehend (2 Inhaltsquellen):** `/hauswirtschaftsraum/` (Verteiler-Karte „Waschmaschine und Trockner verbaut“, MUSS
  `own-cluster-spokes`) · `/kontakt/` (neue FAQ „Was sollte ich für das Gespräch vorbereiten?“). `MIN_INBOUND` (3) ist
  damit noch nicht erreicht (Warnung, bewusst): Im Silo ist sonst nichts gebaut, eine Brücke (z. B. Bad) bräuchte Bens
  Entscheidung. Die dritte Quelle kommt mit dem Ratgeber `/hauswirtschaftsraum/planen/` (FAQ „Darf der Trockner auf die
  Waschmaschine?“), der dann auch den Geschwister-Link ↔ bekommt.
- **Ausgehend (5 von 7):** ↑ `/hauswirtschaftsraum/` (Breadcrumb + IntroStats) · `/moebelplaner/` · `/kontakt/` · 2 Belege
  Verbraucherzentrale. Kein Geschwister gebaut → Geschwister-Pflicht entfällt; kein `/referenzen/` (kein HWR-Projekt).

### `/badmoebel-nach-mass/` launch (2026-07)

- **`/badmoebel-nach-mass/` shipped** als Cluster-Pillar (Silo `badmoebel`, parent `/moebel-nach-mass/`):
  `built: true` + `contentModule: "badmoebel-nach-mass"` + `ANCHORS`-Set in `linking-rules.ts`;
  Nav-Dropdown „Privat" + `sitemap.ts` (prio 0.8).
- **Beidseitig verdrahtet:** `/moebel-nach-mass/` → `/badmoebel-nach-mass/` (mnmWeitereCards-Karte
  „Badmöbel nach Maß", hub→cluster MUSS) · `/badmoebel-nach-mass/` → `/moebel-nach-mass/`
  (Breadcrumb + Karte „Möbel nach Maß" + kontextueller In-Content-Link) · → `/moebelplaner/`
  (IntroStats col3 + MnmMoebelplaner, Conversion-MUSS) · → `/kontakt/` (IntroStats col1, beide
  ExpandingImageCtas, FaqSection) · → `/referenzen/` (Karte „Referenzprojekte", SOLL Trust).
- Bad-Kinder (Waschtisch, Unterschrank, Badschrank, Spiegelschrank, Massivholz, Kosten, kleine
  Bäder) sind **nicht gebaut** → keine Links (launch clean), siehe Backlog-Zeilen oben.

- **Gewerbe hub → clusters** (`/gewerbe/` MnmWeitereLeistungen cards): `/bueroeinrichtung/`, `/praxiseinrichtung/`, `/gastronomieeinrichtung/`, `/ladenbau/`, `/serienmoebel/`, `/leitstellenmoebel/`. *(hub → clusters, silo distribution)*
- **Each Gewerbe cluster → `/gewerbe/`** (breadcrumb "Gewerbe" up-link, Ebene 1→0 within silo).
- **Each Gewerbe cluster → `/moebelplaner/`** (IntroStats col3 CTA + MnmMoebelplaner CTA) **and `/kontakt/`** (IntroStats col1, both ExpandingImageCtas, FaqSection) — conversion targets.
- `/kuechen-nach-mass/` → `/moebel-nach-mass/` (breadcrumb + MnmWeitereLeistungen card "Möbel nach Maß").
- `/kuechen-nach-mass/` → `/moebelplaner/` (MnmMoebelplaner CTA + IntroStats col3 contextual).
- `/kuechen-nach-mass/` → `/kontakt/` (IntroStats col1, both ExpandingImageCtas, FaqSection CTA).
- `/moebel-nach-mass/` → `/kuechen-nach-mass/` (MnmWeitereLeistungen card "Küchen nach Maß"). *(hub → cluster)*
- Footer (all pages) → Pillar-Hubs `/moebel-nach-mass/`, `/gewerbe/`, `/moebelplaner/` only.
- **Header "Über uns" dropdown → `/ueber-uns/`** (nav leaf now live).
- `/ueber-uns/` → `/moebel-nach-mass/` (UeberWofuer "Unsere Leistungen" + UeberNavCards "Leistungen" card). *(authority → Privat hub)*
- `/ueber-uns/` → `/referenzen/` (UeberValues "Beispielprojekte" — repointed from the interim `/gewerbe/` now that `/referenzen/` ships). *(authority → trust hub)*
- `/ueber-uns/` → `/kontakt/` (UeberNavCards "Kontakt" card) — conversion target.

### `/referenzen/` launch (2026-06)

- **`/referenzen/` shipped** as the neutral trust **Referenz-Hub (Aggregator)**: a CollectionPage/ItemList
  bundling realised projects from **both** pillars. Type `brand`, silo-neutral → may link into Privat *and*
  Gewerbe (no silo violation). `built: true` + `contentModule: "referenzen"` in `linking-rules.ts`; added to
  `sitemap.ts` (prio 0.7). New reusable `ReferenzenGrid` section (category `shared`, useCase `reference-grid`).
- **Outbound (forward) links wired** on `/referenzen/`: breadcrumb → `/`; pillar links → `/moebel-nach-mass/`
  + `/gewerbe/`; project cards → `/kuechen-nach-mass/`, `/moebel-nach-mass/`, `/ladenbau/`,
  `/bueroeinrichtung/`, `/gastronomieeinrichtung/`, `/praxiseinrichtung/`; CTAs → `/kontakt/` + `/moebelplaner/`.
  (9 distinct targets, within the brand body-link budget of 10.)
- **`/ueber-uns/` "Beispielprojekte" → `/referenzen/`** (repointed from interim `/gewerbe/`).
### Reverse SOLL trust-links → `/referenzen/` (2026-06-Pass)

Wired via `MnmWeitereLeistungen cards`-Prop (neue silo-konforme Karten-Arrays je Content-Modul):

- **`/kuechen-nach-mass/`** → `/referenzen/` Anker: „Küchenprojekte ansehen" (`WEITERE_LEISTUNGEN_CARDS`-Karte in `kuechen-nach-mass/page.tsx`)
- **`/moebel-nach-mass/`** → `/referenzen/` Anker: „Projekte ansehen" (`mnmWeitereCards` in `moebel-nach-mass.ts`)
- **`/bueroeinrichtung/`** → `/referenzen/` Anker: „Projekte ansehen" (`bueroWeitereCards` in `bueroeinrichtung.ts`)
- **`/gastronomieeinrichtung/`** → `/referenzen/` Anker: „Projekte ansehen" (`gastroWeitereCards` in `gastronomieeinrichtung.ts`)
- **`/serienmoebel/`** → `/referenzen/` Anker: „Projekte ansehen" (`serienWeitereCards` in `serienmoebel.ts`)
- **`/praxiseinrichtung/`** → `/referenzen/` Anker: „Projekte ansehen" (`praxisWeitereCards` in `praxiseinrichtung.ts`)

Gleichzeitig ersetzt die neue Karten-Array-Übergabe die Default-Cards (die fälschlicherweise auf `/moebel-nach-mass/` — Privat-Silo — zeigten) für alle Gewerbe-Cluster.

- **Mixmarkt project card → `/ladenbau/`** (in-silo cluster). Repoint to a future
  `/ladenbau/referenzen/mixmarkt/` detail page when that ships (and embed the project as a teaser on
  the Ladenbau cluster page) — the aggregator's intended hub→detail wiring.

> **Reverse SOLL trust-links → `/referenzen/` (Status nach 2026-06-Pass):** alle 8 wired.
> `/moebelplaner/` und `/kontakt/` wurden über den `FaqSection`-CTA-Slot verdrahtet
> (`ctaHref`/`ctaLabel` als Daten-Prop übergeben, keine Markup-Änderung).
> `/kontakt/` erhielt dazu eine neue `FaqSection` als letzten Seitenabschnitt mit drei
> trust-orientierten FAQ-Items und `ctaHref="/referenzen/"` als letzten Schritt vor der Anfrage.

### Wired in the `audit:links` pass (2026-06)

- **Homepage** `homeRaeume`: `#kontakt` → `/kontakt/`, `#ueber-uns` → `/ueber-uns/` (dead placeholders removed).
- **Footer Menü** (`FOOTER_LINKS.links`): Home → `/`, Leistungen → `/moebel-nach-mass/`, Über uns → `/ueber-uns/`, Kontakt → `/kontakt/`. *(Ratgeber/FAQ stay `#` until those pages ship.)*
- **`/ladenbau/`** breadcrumb up-link fixed: retired `/leistungen/gewerbeeinrichtung` → `/gewerbe/` (canonical, no redirect hop; satisfies the cluster→hub MUSS). URL moved from `/gewerbe/ladenbau/` to flat `/ladenbau/`; parent in `linking-rules.ts` remains `/gewerbe/`.
- **Dead `/project/mixmarkt/`** repointed in-silo: `/moebel-nach-mass/` IntroStats col3 → `/kuechen-nach-mass/`; `/gewerbe/` IntroStats col3 → `/ladenbau/`.
- **`/moebelplaner/`** hero CTA `#moebelplaner` → external planner URL.
- **`/ueber-uns/` added to `sitemap.ts`** (was built but unlisted).
- Removed unused legacy `NAV_LINKS` (phantom `#` placeholders).
- Canonical trailing-slash fixes for `/kontakt`, `/moebel-nach-mass` in touched modules.

### 4 SOLL-Links (2026-06-intern-verlinkung-pass)

- **`/moebelplaner/` → `/referenzen/`** FaqSection CTA (`ctaHref={FAQ_TRUST_CTA.href}`, Anker: „Referenzprojekte ansehen") — letzter Vertrauensaufbau vor der Planung.
- **`/kontakt/` → `/referenzen/`** Neue `FaqSection` am Seitenende (`ctaHref={KONTAKT_FAQ_CTA.href}`, Anker: „Referenzprojekte ansehen") — 3 trust-orientierte FAQ-Items.
- **`/referenzen/` → `/gewerbe/`** `referenzenFaq.gewerbeHref` in `referenzen.ts` (Authority → Gewerbe-Hub; `walkValue` erkennt `*href`-Keys).
- **`/referenzen/` → `/kontakt/`** `referenzenFaq.ctaHref` in `referenzen.ts` + explizit als `ctaHref`-Prop an `FaqSection` übergeben (Conversion).

### Audit-Pass 2026-07-14 (Quick Wins)

- **Footer zurückgebaut auf Prinzip 4** (Entscheidung Ben): `FOOTER_LINKS.leistungen` = nur die zwei
  Pillar-Hubs + Möbelplaner; Cluster-/Produkt-Tiefenlinks entfernt (Cluster sind über die
  Nav-Dropdowns sitewide verlinkt). `FOOTER_ALLOWED_TYPES` in `linking-rules.ts` um
  `homepage` + `brand` erweitert — die Footer-Menü-Spalte (Home/Über uns/Referenzen) ist gewollt.
- **Möbelplaner-Links in Nav + Footer bleiben bewusst extern** (Entscheidung Ben, Conversion-first):
  Header-CTA + Footer zeigen direkt auf `moebelplaner.fast-systemmoebel.de`; die interne
  `/moebelplaner/` wird nur über Body-Links versorgt. Nicht "fixen".
- **Audit-Skript:** (a) Aufwärts-Links entlang der Ancestor-Kette (z. B. Produkt → Großeltern-Hub
  via Breadcrumb) gelten nicht mehr als Cross-Silo; (b) der Regex-Fallback erkennt jetzt auch
  `ctaHref`/`primaryHref`/`*Href`-Keys, nicht nur lowercase `href:`.
- **Backlog abgetragen (verifiziert erledigt):** Homepage-Body verlinkt beide Hubs +
  `/moebelplaner/` + `/kontakt/` (home.ts / BereicheSection); Nav-Dropdowns Privat + Gewerbe
  voll bestückt inkl. Einbauschränke + Dachschrägen-Spoke; `/kuechen-nach-mass/` hat keine
  Cross-Silo-`/gewerbe/`-Karte mehr; `/moebel-nach-mass/` → `/einbauschraenke-nach-mass/` gewired;
  Gewerbe-Cluster → `/referenzen/` (alle 8, s. o.).

> Still open (need a render slot / target page, surfaced by `npm run audit:links`):
> legal pages → `/`; the remaining `#` are genuinely backlog-blocked
> (`/faq/`, `/ratgeber/`, city pages, cookie policy); broader canonical sweep of `nav.ts`.

### `/leitstellenmoebel/` launch (2026-11-25)

- **Knoten:** `cluster-pillar`, Silo `leitstellen`, Eltern `/gewerbe/`, `mustExempt: ["/moebelplaner/"]`. Anker in `ANCHORS` (exact „Leitstellenmöbel“).
- **Eingehend:** `/gewerbe/` (Karte „Leitstellenmöbel nach Maß“ in `gewerbeWeitere`), `/serienmoebel/` (ein Satz in der Karte „Sonderserien & Lohnfertigung“, Brücke), `/leistungen/` (Liste aus `PAGES`, automatisch), Menü Gewerbe → Spalte „Speziallösungen“. Footer bleibt unverändert (nur Pillar-Hubs, Prinzip 4). Startseite: die vier Gewerbe-Kacheln bleiben, ein fünftes Feld würde das Vierer-Raster brechen, `/serienmoebel/` steht dort ebenfalls nicht.
- **Brücke:** `/leitstellenmoebel/` ↔ `/serienmoebel/` (Thema „Gleiche Arbeitsplätze in Serie“). `/serienmoebel/` hat damit zwei Brücken (Grenze `MAX_BRIDGES_PER_PAGE`).
- **Ausgehend:** `/gewerbe/` (Breadcrumb, Satz im Abschnitt „Was wir liefern und was nicht“), `/serienmoebel/` (Abschnitt „Ein Standard für alle Plätze“), `/kontakt/` (FAQ 1). Kein Link in die Büro-Seite (Fremd-Silo).
- Auf `/serienmoebel/` kein Leitstellen-Wort außer diesem einen Satz; die Begriffe Leitstand, Leitwarte, Kontrollraum gehören der neuen Seite.
