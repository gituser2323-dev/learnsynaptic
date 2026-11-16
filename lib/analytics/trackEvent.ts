"use client";

import { getAttribution } from "@/lib/services/analytics";

export type TrackedEventName =
  | "brochure_download"
  | "counselling_form_submit"
  | "lead_form_submit"
  | "whatsapp_click"
  | "phone_click";

export type TrackedEventParams = Record<string, string | number | boolean | undefined>;

/**
 * The one helper every conversion event goes through. Pushes
 * `{ event, ...params, utm_* }` onto window.dataLayer, which Google Tag
 * Manager (and any GA4 tag configured in it) reads. No-ops on the server
 * and never throws, so a tracking failure can't break a click or a form.
 */
export function trackEvent(event: TrackedEventName, params: TrackedEventParams = {}): void {
  if (typeof window === "undefined") return;
  try {
    const attribution = getAttribution()?.last;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event,
      ...params,
      page_path: window.location.pathname,
      ...(attribution?.utm_source ? { utm_source: attribution.utm_source } : {}),
      ...(attribution?.utm_medium ? { utm_medium: attribution.utm_medium } : {}),
      ...(attribution?.utm_campaign ? { utm_campaign: attribution.utm_campaign } : {}),
    });
  } catch {
    /* tracking must never break the UI */
  }
}

/** Best-effort program name for the current URL (e.g. /programs/genai-builder). */
export function programFromPath(path: string): string | undefined {
  const match = /^\/programs\/([^/?#]+)/.exec(path);
  return match ? match[1] : undefined;
}
