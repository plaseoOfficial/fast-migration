import { track } from "@vercel/analytics";
import { phCapture } from "@/lib/posthog";

declare global {
  interface Window {
    /** Matomo-Befehlswarteschlange (siehe MatomoAnalytics). */
    _paq?: unknown[][];
  }
}

type EventWert = string | number | boolean | null;

/** Fenster-Event nach erfolgreichem Absenden, damit der PostHog-Trichter das Formular nicht als Abbruch meldet. */
export const ANFRAGE_GESENDET = "fast:anfrage-gesendet";
type EventProps = Record<string, EventWert>;

/**
 * Matomo-Event-Kategorie je Aktion — nur für die Gruppierung in den Berichten.
 * Die Aktion selbst (= der Event-Name) ist das, woran die Ziele/Goals matchen.
 *
 * Kategorie „Kontakt" = eine echte Kontaktaufnahme (Conversion). „Kontakt-CTA
 * geklickt" gehört bewusst NICHT dazu: das ist nur ein interner Klick auf einen
 * Link zur Kontaktseite, keine Kontaktaufnahme. Seit die Floating-Buttons auf
 * jeder Seite stehen, würde dieser Event die Zielzahlen dominieren und die
 * echten Leads (Formular, Anruf) verwässern — deshalb „Engagement".
 *
 * ACHTUNG: Die Matomo-Ziele matchen auf die AKTION, nicht auf die Kategorie.
 * Diese Zuordnung schaltet das Ziel „Kontakt-CTA geklickt" also NICHT ab — das
 * muss im Matomo-Backend passieren. Ziel-Inventar, Begründung und Anleitung:
 * docs/seo/tracking.md.
 */
const MATOMO_KATEGORIE: Record<string, string> = {
  "Kontaktformular gesendet": "Kontakt",
  "Kontaktformular Fehler": "Kontakt",
  "Telefon geklickt": "Kontakt",
  "E-Mail geklickt": "Kontakt",
  "Kontakt-CTA geklickt": "Engagement",
  "Anfrageblock angesteuert": "Engagement",
  "Möbelplaner geöffnet": "Möbelplaner",
  "FAQ geöffnet": "Engagement",
  "Social geklickt": "Outbound",
  "Google Maps geöffnet": "Outbound",
  "Externer Link geklickt": "Outbound",
};

/** Reihenfolge, in der ein aussagekräftiger Event-"Name" aus den Props gewählt wird. */
const NAME_KEYS = ["label", "netzwerk", "frage", "ziel", "seite"] as const;

/**
 * Zentrales Event-Tracking: feuert denselben Event an Vercel Analytics, Matomo und
 * PostHog (beide cookieless). Eine Signatur, alle Systeme bleiben automatisch synchron.
 *
 * Signaturgleich zum bisherigen `track` aus @vercel/analytics, daher ein
 * 1:1-Ersatz an den bestehenden Aufrufstellen.
 */
export function trackEvent(aktion: string, props?: EventProps): void {
  // 1) Vercel Analytics — unverändertes Verhalten wie zuvor.
  track(aktion, props);

  if (typeof window === "undefined") return;

  // 2) PostHog — gleicher Name, Props unverändert (dort filterbar statt in einen Namen gepresst).
  phCapture(aktion, { ...props, kategorie: MATOMO_KATEGORIE[aktion] ?? "Interaktion" });
  if (aktion === "Kontaktformular gesendet") window.dispatchEvent(new Event(ANFRAGE_GESENDET));

  // 3) Matomo — trackEvent(category, action, [name]).
  const _paq = (window._paq = window._paq ?? []);
  const kategorie = MATOMO_KATEGORIE[aktion] ?? "Interaktion";

  let name: string | undefined;
  for (const key of NAME_KEYS) {
    const wert = props?.[key];
    if (wert != null && wert !== "") {
      name = String(wert);
      break;
    }
  }

  // Die auslösende Zone (z. B. „Floating-Button") führt den Namen an, damit in
  // Matomo auf einen Blick sichtbar ist, WOHER ein Lead kam. Der bisherige Name
  // (Seite bzw. Label) bleibt als Zusatz erhalten — sonst ginge verloren, welche
  // Seite die Kontaktaufnahme ausgelöst hat.
  const zone = props?.zone;
  if (zone != null && zone !== "") {
    name = name ? `${zone} · ${name}` : String(zone);
  }

  _paq.push(name ? ["trackEvent", kategorie, aktion, name] : ["trackEvent", kategorie, aktion]);
}
