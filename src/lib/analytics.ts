declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
    dataLayer?: any[];
  }
}

export const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_ID || "G-N0YLWZTCPC";
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-5M9NKD8C";

export function hasAnalyticsConsent(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const v2Consent = localStorage.getItem("nexovio_consent_v2");
    if (v2Consent) {
      return v2Consent !== "declined";
    }
    const legacy = localStorage.getItem("nexovio_cookie_consent");
    return legacy !== "declined";
  } catch {
    return true;
  }
}

export function trackEvent(eventName: string, params: Record<string, any> = {}) {
  if (typeof window === "undefined") return;

  // 1. Push to GTM dataLayer if present
  if (window.dataLayer) {
    window.dataLayer.push({
      event: eventName,
      ...params,
    });
  }

  // 2. Always dispatch to GA4 gtag when available.
  // Google Consent Mode v2 handles whether to store cookies or send cookieless pings automatically.
  if (window.gtag) {
    window.gtag("event", eventName, params);
  }
}

export interface LeadTrackingContext {
  plan?: string;
  hours?: number | string;
  topic?: string;
  leadType?: string;
}

export interface AcquisitionContext {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  referrer_host?: string;
  landing_path?: string;
}

/**
 * Capture and reuse non-PII UTM and referrer acquisition metadata for lead attribution.
 */
export function getAcquisitionContext(): AcquisitionContext {
  if (typeof window === "undefined") return {};
  const storageKey = "nexovio_acquisition_ctx_v1";
  try {
    const params = new URLSearchParams(window.location.search);
    const utmSource = params.get("utm_source")?.trim() || undefined;
    const utmMedium = params.get("utm_medium")?.trim() || undefined;
    const utmCampaign = params.get("utm_campaign")?.trim() || undefined;
    let referrerHost: string | undefined;
    if (document.referrer) {
      try {
        const refUrl = new URL(document.referrer);
        if (refUrl.hostname && refUrl.hostname !== window.location.hostname) {
          referrerHost = refUrl.hostname;
        }
      } catch {
        // Ignore malformed referrer URL
      }
    }

    const existingRaw = sessionStorage.getItem(storageKey);
    const existing: AcquisitionContext = existingRaw ? JSON.parse(existingRaw) : {};

    const merged: AcquisitionContext = {
      utm_source: utmSource || existing.utm_source,
      utm_medium: utmMedium || existing.utm_medium,
      utm_campaign: utmCampaign || existing.utm_campaign,
      referrer_host: referrerHost || existing.referrer_host,
      landing_path: existing.landing_path || window.location.pathname,
    };

    sessionStorage.setItem(storageKey, JSON.stringify(merged));
    return merged;
  } catch {
    return {};
  }
}

export function trackCtaClick(ctaName: string, location: string, destination?: string) {
  trackEvent("cta_click", {
    cta_name: ctaName,
    cta_location: location,
    destination: destination || "",
    page_path: typeof window !== "undefined" ? window.location.pathname : "",
    page_title: typeof document !== "undefined" ? document.title : "",
  });
}

export function trackFormSubmit(
  formName: string,
  serviceSelected?: string,
  context: LeadTrackingContext = {}
) {
  const acq = getAcquisitionContext();
  // Strictly non-PII conversion payload for analytics
  const payload = {
    form_name: formName,
    service_name: serviceSelected || "unspecified",
    lead_type: context.leadType || "form_inquiry",
    ...(context.plan ? { plan_name: context.plan } : {}),
    ...(context.hours !== undefined && context.hours !== "" ? { estimated_hours: Number(context.hours) || context.hours } : {}),
    ...(context.topic ? { inquiry_topic: context.topic } : {}),
    ...(acq.utm_source ? { acquisition_source: acq.utm_source } : {}),
    ...(acq.utm_medium ? { acquisition_medium: acq.utm_medium } : {}),
    ...(acq.utm_campaign ? { acquisition_campaign: acq.utm_campaign } : {}),
    ...(acq.referrer_host ? { referrer_host: acq.referrer_host } : {}),
    ...(acq.landing_path ? { landing_path: acq.landing_path } : {}),
    page_path: typeof window !== "undefined" ? window.location.pathname : "",
    page_title: typeof document !== "undefined" ? document.title : "",
  };

  trackEvent("contact_form_submit", payload);
  trackEvent("inquiry_submitted", payload);
  // Fire standard GA4 generate_lead conversion event once per accepted submission
  trackEvent("generate_lead", {
    ...payload,
    currency: "USD",
    value: 50.0,
  });
}

export function trackBookingConfirmed(
  bookingSource: string,
  context: LeadTrackingContext = {}
) {
  const acq = getAcquisitionContext();
  const payload = {
    booking_source: bookingSource,
    lead_type: "scheduled_call",
    ...(context.plan ? { plan_name: context.plan } : {}),
    ...(context.topic ? { inquiry_topic: context.topic } : {}),
    ...(acq.utm_source ? { acquisition_source: acq.utm_source } : {}),
    ...(acq.utm_medium ? { acquisition_medium: acq.utm_medium } : {}),
    ...(acq.referrer_host ? { referrer_host: acq.referrer_host } : {}),
    page_path: typeof window !== "undefined" ? window.location.pathname : "",
    page_title: typeof document !== "undefined" ? document.title : "",
  };

  trackEvent("booking_confirmed", payload);
  trackEvent("generate_lead", {
    ...payload,
    currency: "USD",
    value: 75.0,
  });
}

export function trackContactClick(channel: "whatsapp" | "phone" | "email", context?: string) {
  const payload = {
    channel,
    context: context || "direct_contact",
    event_category: "contact_interaction",
    page_path: typeof window !== "undefined" ? window.location.pathname : "",
    page_title: typeof document !== "undefined" ? document.title : "",
  };

  trackEvent(`${channel}_click`, payload);
  trackEvent("contact_click", payload);
}

export function trackPageView(url: string) {
  if (typeof window === "undefined") return;

  const fullUrl = window.location.href;
  const pageTitle = typeof document !== "undefined" ? document.title : "";

  // 1. Update GA4 config with active page context and fire page_view event
  if (window.gtag && GA_TRACKING_ID) {
    window.gtag("config", GA_TRACKING_ID, {
      page_path: url,
      page_location: fullUrl,
      page_title: pageTitle,
    });
    window.gtag("event", "page_view", {
      page_path: url,
      page_location: fullUrl,
      page_title: pageTitle,
    });
  }

  // 2. Push to GTM dataLayer for GTM tag triggers
  if (window.dataLayer) {
    window.dataLayer.push({
      event: "pageview",
      page_path: url,
      page_location: fullUrl,
      page_title: pageTitle,
    });
  }
}
