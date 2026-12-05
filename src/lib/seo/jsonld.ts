/**
 * Schema.org JSON-LD builders. The site had no structured data; this module is
 * the first, scoped to the `/ladenbau` B2B landing page. It emits one
 * `@graph` with LocalBusiness, Service, BreadcrumbList and FAQPage so the page
 * is eligible for local, service and FAQ rich results.
 *
 * Pure data (no React, no `any`). Render the output via:
 *   <script type="application/ld+json"
 *     dangerouslySetInnerHTML={{ __html: JSON.stringify(buildLadenbauJsonLd(...)) }} />
 *
 * NAP from the live Impressum (https://www.fast-systemmoebel.de/impressum.html):
 * Inhaber Johann Fast, Alte Waldstraße 32, 32339 Espelkamp, Tel. 05771 9138312.
 */
import { SITE_URL } from "@/lib/content";
import { ANSPRECHPARTNER } from "@/lib/content/anfrage";
import { stripInlineLinks } from "@/lib/inline-links/parse";

const ORG_ID = `${SITE_URL}/#organization`;

const TELEPHONE = "+49 5771 9138312";
const EMAIL = "anfrage@fast-systemmoebel.de";

/**
 * Öffnungszeiten wie auf /kontakt/ (KontaktStandort) und im Google-Profil
 * (Stand 05.12.2026): Mo–Fr 6–17 Uhr, Sa–So geschlossen. Ändern sich die
 * Zeiten, müssen Kontaktseite, Google-Profil und dieser Wert gleich bleiben.
 */
const OPENING_HOURS = {
  "@type": "OpeningHoursSpecification",
  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  opens: "06:00",
  closes: "17:00",
} as const;

/**
 * Recursively strips `[Anker](/ziel/)` inline-link markers from every string
 * value in a JSON-LD graph, leaving only the anchor text. Content-copy
 * strings (FAQ answers, descriptions, …) may contain the marker syntax —
 * `renderInlineLinks` turns it into an `<a>` for HTML output — but
 * `application/ld+json` is machine-read structured data, not HTML, so the raw
 * marker syntax must never reach it. Apply once at the serialization edge
 * rather than stripping every source string individually.
 */
export function stripJsonLdLinks<T>(value: T): T {
  if (typeof value === "string") return stripInlineLinks(value) as unknown as T;
  if (Array.isArray(value)) return value.map((v) => stripJsonLdLinks(v)) as unknown as T;
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [key, v] of Object.entries(value as Record<string, unknown>)) {
      out[key] = stripJsonLdLinks(v);
    }
    return out as T;
  }
  return value;
}

const SOCIAL_PROFILES = [
  "https://www.instagram.com/fastsystemmobel/",
  "https://www.facebook.com/fastsystemmobel/",
];

/** Montage deutschlandweit auf Anfrage (Fertigung in Espelkamp). */
const SERVICE_AREA = { "@type": "Country", name: "DE" } as const;

export interface BreadcrumbCrumb {
  label: string;
  href?: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export interface LadenbauJsonLdOptions {
  /** Absolute URL of the page (e.g. `${SITE_URL}/ladenbau`). */
  pageUrl: string;
  /** Service name / page subject. */
  name: string;
  description: string;
  breadcrumb: BreadcrumbCrumb[];
  faq: FaqEntry[];
  /**
   * Schema.org `Service.serviceType`. Defaults to "Ladenbau nach Maß" so the
   * original `/ladenbau` page stays byte-identical; the Gewerbe-cluster
   * pages (Büro, Gastro, Serie, Praxis) pass their own type.
   */
  serviceType?: string;
}

/** Alias: the builder is generic across all Gewerbe service-cluster pages. */
export type ServicePageJsonLdOptions = LadenbauJsonLdOptions;

/** Resolve a site-relative path to an absolute URL; pass-through for absolutes. */
function abs(pathOrUrl: string): string {
  return /^https?:\/\//.test(pathOrUrl) ? pathOrUrl : `${SITE_URL}${pathOrUrl}`;
}

/**
 * The shared Organization/LocalBusiness node (NAP, founder, social, service
 * area), identified by the stable {@link ORG_ID}. Every page emits its own copy
 * so Google can resolve the entity per-page; cross-page `@id` references
 * (publisher / provider) all point at this same node.
 */
function organizationNode() {
  return {
    "@type": "LocalBusiness",
    "@id": ORG_ID,
    name: "Fast Systemmöbel",
    url: SITE_URL,
    logo: abs("/images/2025/11/logo_fast-systemmoebel.svg"),
    image: abs("/images/2025/11/logo_fast-systemmoebel.svg"),
    foundingDate: "1996",
    founder: { "@type": "Person", name: "Johann Fast" },
    employee: {
      "@type": "Person",
      name: ANSPRECHPARTNER.name,
      jobTitle: ANSPRECHPARTNER.funktion,
    },
    telephone: TELEPHONE,
    faxNumber: "+49 5771 9138314",
    email: EMAIL,
    openingHoursSpecification: [OPENING_HOURS],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Beratung und Anfragen",
      name: `${ANSPRECHPARTNER.name}, ${ANSPRECHPARTNER.funktion}`,
      telephone: TELEPHONE,
      email: EMAIL,
      areaServed: "DE",
      availableLanguage: "de",
      hoursAvailable: OPENING_HOURS,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Alte Waldstraße 32",
      addressLocality: "Espelkamp",
      postalCode: "32339",
      addressRegion: "Nordrhein-Westfalen",
      addressCountry: "DE",
    },
    areaServed: SERVICE_AREA,
    sameAs: SOCIAL_PROFILES,
  };
}

export function buildLadenbauJsonLd({
  pageUrl,
  name,
  description,
  breadcrumb,
  faq,
  serviceType = "Ladenbau nach Maß",
}: LadenbauJsonLdOptions) {
  const localBusiness = organizationNode();

  const service = {
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    serviceType,
    name,
    description,
    provider: { "@id": ORG_ID },
    areaServed: SERVICE_AREA,
    url: pageUrl,
  };

  const breadcrumbList = {
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: breadcrumb.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.label,
      item: crumb.href ? abs(crumb.href) : pageUrl,
    })),
  };

  const faqPage = {
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    mainEntity: faq.map((entry) => ({
      "@type": "Question",
      name: entry.question,
      acceptedAnswer: { "@type": "Answer", text: entry.answer },
    })),
  };

  return stripJsonLdLinks({
    "@context": "https://schema.org",
    "@graph": [localBusiness, service, breadcrumbList, faqPage],
  });
}

/**
 * Preferred name for new Gewerbe service-cluster pages (Büro, Gastro, Serie,
 * Praxis). Same builder as {@link buildLadenbauJsonLd}; pass `serviceType`.
 */
export const buildServicePageJsonLd = buildLadenbauJsonLd;

// ---------------------------------------------------------------------------
// Homepage (`/`) — WebSite + Organization + FAQPage
// ---------------------------------------------------------------------------

export interface HomeJsonLdOptions {
  /** The homepage FAQ entries (shared `FAQS`). */
  faq: FaqEntry[];
}

/**
 * Authority graph for the homepage: the site-wide `WebSite` node (referenced by
 * other pages via `isPartOf`), the shared `Organization`/`LocalBusiness` node
 * (referenced via `publisher`/`provider`), and the homepage `FAQPage`.
 */
export function buildHomeJsonLd({ faq }: HomeJsonLdOptions) {
  const website = {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: "Fast Systemmöbel",
    inLanguage: "de-DE",
    publisher: { "@id": ORG_ID },
  };

  const faqPage = {
    "@type": "FAQPage",
    "@id": `${SITE_URL}/#faq`,
    mainEntity: faq.map((entry) => ({
      "@type": "Question",
      name: entry.question,
      acceptedAnswer: { "@type": "Answer", text: entry.answer },
    })),
  };

  return stripJsonLdLinks({
    "@context": "https://schema.org",
    "@graph": [website, organizationNode(), faqPage],
  });
}

// ---------------------------------------------------------------------------
// Brand page (`/ueber-uns/`) — Organization + BreadcrumbList (no Service/FAQ)
// ---------------------------------------------------------------------------

export interface BrandPageJsonLdOptions {
  /** Absolute URL of the page (e.g. `${SITE_URL}/ueber-uns/`). */
  pageUrl: string;
  breadcrumb: BreadcrumbCrumb[];
}

/**
 * Structured data for the brand/authority page: the shared
 * Organization/LocalBusiness node plus a BreadcrumbList. No Service or FAQPage
 * (the page sells nothing and renders no FAQ).
 */
export function buildBrandPageJsonLd({ pageUrl, breadcrumb }: BrandPageJsonLdOptions) {
  const breadcrumbList = {
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: breadcrumb.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.label,
      item: crumb.href ? abs(crumb.href) : pageUrl,
    })),
  };

  return stripJsonLdLinks({
    "@context": "https://schema.org",
    "@graph": [organizationNode(), breadcrumbList],
  });
}

// ---------------------------------------------------------------------------
// Reference hub (`/referenzen/`) — CollectionPage + ItemList + ImageObject
// ---------------------------------------------------------------------------

export interface ReferenzItem {
  /** Project title (ImageObject.name / ListItem name). */
  name: string;
  /** Site-relative or absolute image URL. */
  image: string;
  description: string;
  /** Page the project links to (cluster today, detail page later). */
  href: string;
}

export interface ReferenzenJsonLdOptions {
  /** Absolute URL of the page (e.g. `${SITE_URL}/referenzen/`). */
  pageUrl: string;
  /** Page subject / CollectionPage name. */
  name: string;
  description: string;
  breadcrumb: BreadcrumbCrumb[];
  projects: ReferenzItem[];
  faq: FaqEntry[];
}

/**
 * Structured data for the reference aggregator: a CollectionPage whose
 * mainEntity is an ItemList of the projects (each an ImageObject), plus a
 * BreadcrumbList and a FAQPage. Mirrors the spec schema set
 * (CollectionPage | ItemList | ImageObject | BreadcrumbList).
 */
export function buildReferenzenJsonLd({
  pageUrl,
  name,
  description,
  breadcrumb,
  projects,
  faq,
}: ReferenzenJsonLdOptions) {
  const itemList = {
    "@type": "ItemList",
    "@id": `${pageUrl}#projects`,
    name,
    numberOfItems: projects.length,
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: abs(project.href),
      item: {
        "@type": "ImageObject",
        name: project.name,
        description: project.description,
        contentUrl: abs(project.image),
        url: abs(project.href),
        representativeOfPage: false,
      },
    })),
  };

  const collectionPage = {
    "@type": "CollectionPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name,
    description,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    publisher: { "@id": ORG_ID },
    mainEntity: { "@id": `${pageUrl}#projects` },
  };

  const breadcrumbList = {
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: breadcrumb.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.label,
      item: crumb.href ? abs(crumb.href) : pageUrl,
    })),
  };

  const faqPage = {
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    mainEntity: faq.map((entry) => ({
      "@type": "Question",
      name: entry.question,
      acceptedAnswer: { "@type": "Answer", text: entry.answer },
    })),
  };

  return stripJsonLdLinks({
    "@context": "https://schema.org",
    "@graph": [collectionPage, itemList, breadcrumbList, faqPage],
  });
}
