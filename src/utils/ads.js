/** Google Ads account + conversion labels */
export const GOOGLE_ADS = {
  id: "AW-18379199827",
  /** Official Click to call conversion from Google Ads */
  callConversion: "AW-18379199827/v3qECPTZ38AdENOq8btE",
  /**
   * Optional: paste WhatsApp / Book conversion labels here when created in Ads.
   * Until then we still fire measurable gtag events (whatsapp_click / book_now_click).
   */
  whatsappConversion: "AW-18379199827/oixoCKzd4MAdENOq8btE",
  bookConversion: null,
};

function hasGtag() {
  return typeof window !== "undefined" && typeof window.gtag === "function";
}

function navigateTo(url, { newTab = false } = {}) {
  if (!url) return;
  if (newTab) {
    window.open(url, "_blank", "noopener,noreferrer");
  } else {
    window.location.href = url;
  }
}

/**
 * Fire a Google Ads conversion (if label provided) + named engagement event,
 * then navigate. Always returns false for onclick="return ..." patterns.
 */
function reportAndGo({
  url,
  eventName,
  sendTo,
  value = 1.0,
  newTab = false,
}) {
  const go = () => navigateTo(url, { newTab });

  if (!hasGtag()) {
    go();
    return false;
  }

  let navigated = false;
  const once = () => {
    if (navigated) return;
    navigated = true;
    go();
  };

  // Named event — visible in Google tag / can be mapped as conversion later
  window.gtag("event", eventName, {
    send_to: GOOGLE_ADS.id,
    event_callback: sendTo ? undefined : once,
    event_timeout: 2000,
  });

  // Official conversion hit when label exists
  if (sendTo) {
    window.gtag("event", "conversion", {
      send_to: sendTo,
      value,
      currency: "INR",
      event_callback: once,
      event_timeout: 2000,
    });
  }

  setTimeout(once, 2000);
  return false;
}

/** Click-to-call conversion (AW-18379199827/v3qECPTZ38AdENOq8btE) */
export function reportCallConversion(url) {
  return reportAndGo({
    url,
    eventName: "click_to_call",
    sendTo: GOOGLE_ADS.callConversion,
    value: 1.0,
    newTab: false,
  });
}

export function handleCallClick(event, telUrl) {
  event.preventDefault();
  reportCallConversion(telUrl);
}

/** WhatsApp lead click */
export function reportWhatsAppConversion(url) {
  return reportAndGo({
    url,
    eventName: "whatsapp_click",
    sendTo: GOOGLE_ADS.whatsappConversion,
    value: 1.0,
    newTab: true,
  });
}

export function handleWhatsAppClick(event, url) {
  event.preventDefault();
  reportWhatsAppConversion(url);
}

/** Book Now → booking engine click */
export function reportBookConversion(url) {
  return reportAndGo({
    url,
    eventName: "book_now_click",
    sendTo: GOOGLE_ADS.bookConversion,
    value: 1.0,
    newTab: true,
  });
}

export function handleBookClick(event, url) {
  event.preventDefault();
  reportBookConversion(url);
}
