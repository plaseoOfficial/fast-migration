/** Nur die Live-Domain zählt. localhost, Vercel-Vorschauen und Spiegel bleiben draußen. */
export const LIVE_HOSTS = ["www.fast-systemmoebel.de", "fast-systemmoebel.de"];

/**
 * Eigene Besuche abmelden: einmal `?notrack=1` aufrufen setzt den Merker auf diesem
 * Gerät/Browser, `?notrack=0` hebt ihn wieder auf. Er liegt nur dort, wo ihn jemand
 * selbst gesetzt hat; normale Besucher bekommen nichts gespeichert. Gilt für Matomo
 * und PostHog gleichermaßen.
 */
const OPT_OUT_KEY = "fast-kein-tracking";

export function trackingErlaubt(): boolean {
  if (!LIVE_HOSTS.includes(window.location.hostname)) return false;
  try {
    const notrack = new URLSearchParams(window.location.search).get("notrack");
    if (notrack === "1") localStorage.setItem(OPT_OUT_KEY, "1");
    if (notrack === "0") localStorage.removeItem(OPT_OUT_KEY);
    return localStorage.getItem(OPT_OUT_KEY) !== "1";
  } catch {
    return true; // localStorage gesperrt (z. B. privater Modus) → normal zählen
  }
}
