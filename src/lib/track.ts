/**
 * Dispara eventos de conversão para GA4, GTM (dataLayer) e Meta Pixel,
 * apenas para as ferramentas que estiverem carregadas na página.
 */
type Params = Record<string, string | number | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
  }
}

export function trackEvent(name: string, params: Params = {}) {
  if (typeof window === "undefined") return;
  window.gtag?.("event", name, params);
  window.dataLayer?.push({ event: name, ...params });
}

/** Evento padrão de lead: generate_lead (GA4/GTM) + Lead/Contact (Meta). */
export function trackLead(location: string, channel = "whatsapp") {
  trackEvent("generate_lead", { location, channel });
  window.fbq?.("track", channel === "whatsapp" ? "Contact" : "Lead", { content_name: location });
}
