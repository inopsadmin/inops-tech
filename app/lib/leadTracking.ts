/** Browser side of lead tracking: first-touch attribution and GA4 lead events. No personal data goes to GA4. */

export type Attribution = {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  utm_term: string;
  referrer: string;
  landing_page: string;
};

const KEY = "inops_attribution";
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
export const GROUP_DOMAINS = ["inops.tech", "iddion.com", "sambal.work"];

/** Call on the first page of a visit; a new campaign-tagged landing replaces the stored values. */
export function captureAttribution(): Attribution {
  const query = new URLSearchParams(window.location.search);
  let stored: Attribution | null = null;
  try {
    stored = JSON.parse(sessionStorage.getItem(KEY) ?? "null");
  } catch {
    /* storage blocked or corrupt: capture again */
  }
  if (stored && !query.get("utm_source")) return stored;

  const next = {
    referrer: document.referrer.slice(0, 500),
    landing_page: window.location.href.slice(0, 500),
  } as Attribution;
  for (const key of UTM_KEYS) next[key] = (query.get(key) ?? "").slice(0, 100);
  try {
    sessionStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* ignore */
  }
  return next;
}

export type ButtonClick = { button_text: string; button_page: string; button_area: string };

const CLICK_KEY = "inops_last_button";

/** Keeps the latest click for this visit, so the next form can say which button led to it. */
export function rememberClick(click: ButtonClick) {
  try {
    sessionStorage.setItem(CLICK_KEY, JSON.stringify(click));
  } catch {
    /* ignore */
  }
}

function lastClick(): Partial<ButtonClick> {
  try {
    return JSON.parse(sessionStorage.getItem(CLICK_KEY) ?? "{}");
  } catch {
    return {};
  }
}

/** The hidden fields every form submits along with what the visitor typed. */
export function leadContext() {
  return { ...captureAttribution(), ...lastClick(), page: window.location.pathname };
}

/** Carries the campaign tags across to the other group sites, which keep their own storage. */
export function withCampaign(href: string): string {
  const url = new URL(href, window.location.href);
  const sibling = GROUP_DOMAINS.some((d) => url.hostname === d || url.hostname === `www.${d}`);
  if (!sibling || url.hostname === window.location.hostname || url.searchParams.has("utm_source")) return href;
  const attribution = captureAttribution();
  if (!attribution.utm_source) return href;
  for (const key of UTM_KEYS) if (attribution[key]) url.searchParams.set(key, attribution[key]);
  return url.toString();
}

export function gaEvent(name: string, params: Record<string, string> = {}) {
  const w = window as Window & { gtag?: (...args: unknown[]) => void };
  w.gtag?.("event", name, params);
}

/** Call only after the server accepted the form. `demo` marks a demo or site-audit booking. */
export function trackLead(form: string, demo = false) {
  gaEvent("generate_lead", { form_location: form });
  if (demo) gaEvent("demo_booked", { form_location: form });
}
