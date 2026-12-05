// Push a custom event to the GTM dataLayer. Configure a matching
// "Custom Event" trigger in GTM to forward it to GA4.
// Never pass personal data (emails, names) here.
export function trackEvent(event, params = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}
