import type { PostHog } from "posthog-js";

/**
 * PostHog (EU-Cloud, Frankfurt), Projekt „Fast Systemmöbel“. Der Projektschlüssel ist
 * öffentlich und steht fest im Code wie die Matomo-Adresse, damit nichts an einer
 * Vercel-Variable hängt.
 */
const POSTHOG_TOKEN = "phc_xP2LuzyQEvqsZJ5aqvHyEjfZNxbKfz3Ns9zucmNzjHAW";
const POSTHOG_HOST = "https://eu.i.posthog.com";

type Wert = string | number | boolean | null;
export type PostHogProps = Record<string, Wert>;

let instanz: PostHog | null = null;
let abgeschaltet = false;
const warteschlange: { name: string; props?: PostHogProps; beacon: boolean }[] = [];

/**
 * Lädt posthog-js erst nach dem ersten Rendern (eigener Chunk, bremst die Seite nicht)
 * und startet es cookielos: keine Cookies, kein localStorage, kein sessionStorage.
 * Besucher werden nur über einen täglich wechselnden Hash auf PostHogs Servern
 * zusammengefasst. Darum kein Banner nötig, aber auch keine Sitzungsaufnahmen
 * (die braucht eine Sitzungs-ID im Browser).
 */
export function startePostHog(basis: PostHogProps): void {
  void import("posthog-js").then(({ default: posthog }) => {
    posthog.init(POSTHOG_TOKEN, {
      api_host: POSTHOG_HOST,
      ui_host: "https://eu.posthog.com",
      defaults: "2026-05-30",
      cookieless_mode: "always",
      person_profiles: "identified_only",
      capture_pageview: "history_change",
      capture_pageleave: true,
      autocapture: true,
      rageclick: true,
      capture_dead_clicks: true,
      enable_heatmaps: true,
      disable_session_recording: true,
      disable_surveys: true,
      disable_product_tours: true,
      disable_conversations: true,
      disable_web_experiments: true,
      advanced_disable_flags: true,
      before_send: (event) => {
        if (!event) return null;
        const pfad = event.properties?.$pathname;
        if (typeof pfad === "string" && pfad.startsWith("/library")) return null;
        return event;
      },
    });
    posthog.register(basis);
    instanz = posthog;
    for (const e of warteschlange.splice(0)) senden(e.name, e.props, e.beacon);
  });
}

/** Tracking ist auf diesem Gerät/Host aus: Warteschlange verwerfen, nichts mehr sammeln. */
export function posthogAus(): void {
  abgeschaltet = true;
  warteschlange.length = 0;
}

function senden(name: string, props: PostHogProps | undefined, beacon: boolean) {
  instanz?.capture(name, props, beacon ? { transport: "sendBeacon" } : undefined);
}

/**
 * Event an PostHog. Vor dem Laden landen Events in einer kurzen Warteschlange,
 * damit Klicks in den ersten Sekunden nicht verloren gehen. `beacon` für Events
 * beim Verlassen der Seite.
 */
export function phCapture(name: string, props?: PostHogProps, beacon = false): void {
  if (typeof window === "undefined" || abgeschaltet) return;
  if (instanz) {
    senden(name, props, beacon);
    return;
  }
  if (warteschlange.length < 50) warteschlange.push({ name, props, beacon });
}
