/**
 * Woher kommt ein Besuch? Wird einmal beim ersten Laden aus URL-Parametern und
 * Referrer bestimmt und hängt danach an jedem PostHog-Event (`kanal`, `einstieg`).
 * Gleiche Kanalnamen wie bei den anderen plaseo-Kunden, damit Auswertungen
 * vergleichbar bleiben.
 */

const SUCHMASCHINEN: Record<string, string> = {
  google: "google-organisch",
  bing: "bing-organisch",
  duckduckgo: "suche-sonstige",
  ecosia: "suche-sonstige",
  yahoo: "suche-sonstige",
  qwant: "suche-sonstige",
  startpage: "suche-sonstige",
  "t-online": "suche-sonstige",
  web: "suche-sonstige",
};

const KI = ["chatgpt.com", "chat.openai.com", "perplexity.ai", "gemini.google.com", "copilot.microsoft.com", "claude.ai"];

const SOCIAL = ["instagram.com", "facebook.com", "linkedin.com", "pinterest.com", "pinterest.de", "youtube.com", "tiktok.com"];

function passt(host: string, domain: string): boolean {
  return host === domain || host.endsWith(`.${domain}`);
}

export function bestimmeKanal(url: URL, referrer: string): string {
  const p = url.searchParams;
  const quelle = (p.get("utm_source") ?? "").toLowerCase();
  const medium = (p.get("utm_medium") ?? "").toLowerCase();

  if (p.has("gclid") || p.has("gbraid") || p.has("wbraid")) return "google-ads";
  if (["cpc", "ppc", "paid", "paidsearch"].includes(medium)) {
    return quelle.includes("bing") || quelle.includes("microsoft") ? "bing-ads" : "google-ads";
  }
  if (p.has("msclkid")) return "bing-ads";
  if (p.has("fbclid") || quelle.includes("facebook") || quelle.includes("instagram") || quelle === "meta") {
    return medium.includes("paid") ? "meta" : "social";
  }
  if (quelle.includes("gbp") || quelle.includes("gmb") || quelle.includes("google_business") || quelle.includes("googlemaps")) {
    return "gbp";
  }
  if (quelle.includes("chatgpt") || quelle.includes("perplexity") || quelle.includes("gemini") || quelle.includes("copilot")) {
    return "ki";
  }
  if (quelle) return quelle.slice(0, 40);

  if (!referrer) return "direkt";
  let host: string;
  try {
    host = new URL(referrer).hostname.replace(/^www\./, "");
  } catch {
    return "direkt";
  }
  if (host === url.hostname.replace(/^www\./, "")) return "intern";
  if (host === "moebelplaner.fast-systemmoebel.de") return "moebelplaner";
  if (KI.some((d) => passt(host, d))) return "ki";
  if (host.startsWith("maps.google.") || host === "business.google.com") return "gbp";
  for (const [name, kanal] of Object.entries(SUCHMASCHINEN)) {
    if (host.startsWith(`${name}.`) || host.includes(`.${name}.`)) return kanal;
  }
  if (SOCIAL.some((d) => passt(host, d)) || host === "l.facebook.com" || host === "lm.facebook.com") return "social";
  return "verweis";
}

/** Gerätegröße grob nach der Breite, so wie die Seite selbst umbricht. */
export function geraet(): string {
  const b = window.innerWidth;
  if (b < 768) return "handy";
  if (b < 1024) return "tablet";
  return "desktop";
}
