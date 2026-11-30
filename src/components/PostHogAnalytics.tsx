"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { bestimmeKanal, geraet } from "@/lib/kanal";
import { phCapture, posthogAus, startePostHog } from "@/lib/posthog";
import { ANFRAGE_GESENDET } from "@/lib/analytics";
import { trackingErlaubt } from "@/lib/tracking-erlaubt";

/**
 * PostHog für die Frage „Wo steigen Besucher vor der Anfrage aus?“. Seitenaufrufe,
 * Klicks, Heatmaps, Scrolltiefe und tote Klicks erfasst posthog-js selbst. Dazu kommt
 * hier der Anfrage-Trichter, den kein Klick-Event abbildet:
 *
 *   Anfrageblock gesehen → Formular begonnen → Kontaktformular gesendet
 *                                           ↘ Formular abgebrochen (letztes Feld)
 *
 * Erfasst werden nur Feldnamen und die Zahl ausgefüllter Felder, nie Eingaben.
 * Gleiche Regeln wie Matomo: nur Live-Domain, `?notrack=1` meldet ab, /library zählt nicht.
 */

/** Versteckte Felder und die Spam-Falle zählen nicht als Eingabe. */
const KEINE_EINGABE = new Set(["firma", "variante", "zeile", "seite"]);

type Stand = { formular: string; seite: string; letztesFeld: string; felder: number; gemeldet: boolean };

const offen = new Map<HTMLFormElement, Stand>();

function formularName(form: HTMLFormElement): string {
  const variante = form.querySelector<HTMLInputElement>('input[name="variante"]')?.value;
  return variante ? `anfrageblock-${variante}` : "kontaktseite";
}

function feldName(el: Element): string | null {
  if (!(el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement)) return null;
  if (el instanceof HTMLInputElement && el.type === "hidden") return null;
  if (!el.name || KEINE_EINGABE.has(el.name)) return null;
  return el.name;
}

function ausgefuellt(form: HTMLFormElement): number {
  const namen = new Set<string>();
  for (const el of Array.from(form.elements)) {
    const name = feldName(el);
    if (!name) continue;
    // Nur, was der Besucher selbst geändert hat: Vorbelegungen (Objektart, Weg) zählen nicht.
    if (el instanceof HTMLSelectElement) {
      if (Array.from(el.selectedOptions).every((o) => o.defaultSelected) || !el.value.trim()) continue;
    } else if (el instanceof HTMLInputElement) {
      if ((el.type === "radio" || el.type === "checkbox") && (!el.checked || el.defaultChecked)) continue;
      if (el.type === "file" && !el.files?.length) continue;
      if (el.type !== "radio" && el.type !== "checkbox" && el.type !== "file" && el.defaultValue === el.value) continue;
      if (!el.value.trim()) continue;
    } else if (!(el instanceof HTMLTextAreaElement) || !el.value.trim()) {
      continue;
    }
    namen.add(name);
  }
  return namen.size;
}

/** Begonnene, nicht abgeschickte Formulare als Abbruch melden (beim Verlassen der Seite/Route). */
function meldeAbbrueche() {
  for (const [form, stand] of offen) {
    if (stand.gemeldet) continue;
    stand.gemeldet = true;
    phCapture(
      "Formular abgebrochen",
      {
        formular: stand.formular,
        seite: stand.seite,
        letztes_feld: stand.letztesFeld,
        felder_ausgefuellt: form.isConnected ? ausgefuellt(form) : stand.felder,
      },
      true,
    );
  }
}

function beobachteAnfrageblock(seite: string): () => void {
  let beobachter: IntersectionObserver | null = null;
  const timer = window.setTimeout(() => {
    const block = document.getElementById("anfrage");
    if (!block) return;
    beobachter = new IntersectionObserver(
      (eintraege) => {
        if (!eintraege.some((e) => e.isIntersecting)) return;
        const variante = block.querySelector<HTMLInputElement>('input[name="variante"]')?.value ?? null;
        phCapture("Anfrageblock gesehen", { seite, variante });
        beobachter?.disconnect();
      },
      { threshold: 0.3 },
    );
    beobachter.observe(block);
  }, 400);
  return () => {
    window.clearTimeout(timer);
    beobachter?.disconnect();
  };
}

export function PostHogAnalytics() {
  const pathname = usePathname();

  useEffect(() => {
    if (!trackingErlaubt()) {
      posthogAus();
      return;
    }
    const url = new URL(window.location.href);
    startePostHog({
      kanal: bestimmeKanal(url, document.referrer),
      einstieg: url.pathname,
      geraet: geraet(),
    });

    const beiFokus = (e: FocusEvent) => {
      const el = e.target;
      if (!(el instanceof Element)) return;
      const name = feldName(el);
      const form = el.closest("form");
      if (!name || !form) return;
      const stand = offen.get(form);
      if (stand) {
        stand.letztesFeld = name;
        return;
      }
      const neu: Stand = { formular: formularName(form), seite: window.location.pathname, letztesFeld: name, felder: ausgefuellt(form), gemeldet: false };
      offen.set(form, neu);
      phCapture("Formular begonnen", { formular: neu.formular, seite: neu.seite, erstes_feld: name });
    };
    // Beim Routenwechsel ist das Formular schon ausgehängt, darum den Stand laufend mitführen.
    const beiEingabe = (e: Event) => {
      const form = e.target instanceof Element ? e.target.closest("form") : null;
      const stand = form ? offen.get(form) : undefined;
      if (form && stand) stand.felder = ausgefuellt(form);
    };
    const beiGesendet = () => offen.clear();
    const beiVerlassen = () => meldeAbbrueche();
    const beiVerstecken = () => {
      if (document.visibilityState === "hidden") meldeAbbrueche();
    };

    document.addEventListener("focusin", beiFokus);
    document.addEventListener("input", beiEingabe);
    document.addEventListener("change", beiEingabe);
    window.addEventListener(ANFRAGE_GESENDET, beiGesendet);
    window.addEventListener("pagehide", beiVerlassen);
    document.addEventListener("visibilitychange", beiVerstecken);
    return () => {
      document.removeEventListener("focusin", beiFokus);
      document.removeEventListener("input", beiEingabe);
      document.removeEventListener("change", beiEingabe);
      window.removeEventListener(ANFRAGE_GESENDET, beiGesendet);
      window.removeEventListener("pagehide", beiVerlassen);
      document.removeEventListener("visibilitychange", beiVerstecken);
    };
  }, []);

  useEffect(() => {
    if (pathname.startsWith("/library")) return;
    const aufraeumen = beobachteAnfrageblock(pathname);
    return () => {
      aufraeumen();
      meldeAbbrueche();
      offen.clear();
    };
  }, [pathname]);

  return null;
}
