"use client";

import Script from "next/script";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __pendingConversions?: Array<Record<string, unknown>>;
  }
}

const BOOKING_SEND_TO = "AW-18599140440/939hCL7h8dcdENi44aRF";

export function trackBookingConversion() {
  if (typeof window === "undefined") return;

  window.dataLayer = window.dataLayer || [];
  const payload = { send_to: BOOKING_SEND_TO };

  if (typeof window.gtag === "function") {
    window.gtag("event", "conversion", payload);
    return;
  }

  window.dataLayer.push(["event", "conversion", payload]);
  window.__pendingConversions = window.__pendingConversions || [];
  window.__pendingConversions.push(payload);
}

export default function GoogleTag() {
  return (
    <>
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=AW-18599140440"
        strategy="afterInteractive"
      />
      <Script id="google-ads-tag" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', 'AW-18599140440');

          if (Array.isArray(window.__pendingConversions)) {
            while (window.__pendingConversions.length > 0) {
              const item = window.__pendingConversions.shift();
              if (item) gtag('event', 'conversion', item);
            }
          }
        `}
      </Script>
    </>
  );
}
