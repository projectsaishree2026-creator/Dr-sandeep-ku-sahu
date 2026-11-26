"use client";
import Script from "next/script";
import { useEffect } from "react";
import { GA_ID, trackEvent } from "@/lib/analytics";

/**
 * Loads GA4 (only when NEXT_PUBLIC_GA_ID is set) and tracks every
 * WhatsApp / phone / email link click site-wide with one delegated listener,
 * so new buttons are tracked automatically.
 */
export default function Analytics() {
  useEffect(() => {
    if (!GA_ID) return;

    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a");
      if (!link) return;
      const href = link.getAttribute("href") || "";

      let event: string | null = null;
      if (href.startsWith("tel:")) event = "click_call";
      else if (href.includes("wa.me/") || href.includes("api.whatsapp.com")) event = "click_whatsapp";
      else if (href.startsWith("mailto:")) event = "click_email";
      if (!event) return;

      trackEvent(event, {
        link_url: href.split("?")[0],
        link_text: link.textContent?.trim().slice(0, 80) || link.getAttribute("aria-label") || "",
        page_path: window.location.pathname,
      });
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  if (!GA_ID) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  );
}
