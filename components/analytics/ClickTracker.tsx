"use client";

import { useEffect } from "react";
import { programFromPath, trackEvent } from "@/lib/analytics/trackEvent";

/**
 * One delegated click listener that tracks every phone link (tel:),
 * WhatsApp link (wa.me / api.whatsapp.com) and brochure/syllabus link on
 * the site, including ones added later. Renders nothing.
 */
export function ClickTracker() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const target = e.target as Element | null;
      const link = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link) return;
      const href = link.getAttribute("href") || "";
      const location = window.location.pathname;
      const program = programFromPath(href) ?? programFromPath(location);

      if (href.startsWith("tel:")) {
        trackEvent("phone_click", { phone: href.slice(4), location });
      } else if (/(^|\/\/)(wa\.me|api\.whatsapp\.com)/.test(href)) {
        trackEvent("whatsapp_click", { link_url: href, location, program });
      } else if (/#brochure\b|brochure|syllabus/i.test(href) || /brochure|syllabus/i.test(link.textContent || "")) {
        trackEvent("brochure_download", { program, location });
      }
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
