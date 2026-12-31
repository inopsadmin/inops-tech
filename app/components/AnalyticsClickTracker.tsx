"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { captureAttribution, rememberClick, withCampaign } from "@/app/lib/leadTracking";

/** Where on the page the clicked element sits. */
function areaOf(el: Element) {
  if (el.closest('[role="region"][aria-label$=" menu"]')) return "header menu";
  if (el.closest("aside")) return "side menu";
  if (el.closest("header")) return "header";
  if (el.closest("footer")) return "footer";
  if (el.closest("form")) return "form";
  return "page";
}

export default function AnalyticsClickTracker() {
  const pathname = usePathname();

  useEffect(() => {
    captureAttribution();
  }, []);

  // Fire page_view on client-side route changes so GA4 never shows "(not set)" landing pages
  useEffect(() => {
    const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
    if (!gtag) return;
    gtag("event", "page_view", {
      page_location: window.location.href,
      page_path: pathname,
    });
  }, [pathname]);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      const el = (e.target as Element).closest('a, button, [role="button"]');
      if (!el) return;

      const label = el.getAttribute("aria-label") || (el as HTMLElement).innerText || el.getAttribute("title") || "";
      // First line only: menu links and cards also carry a description.
      const text = (label.trim().split("\n")[0] ?? "").replace(/\s+/g, " ").slice(0, 100);
      const click = { button_text: text, button_page: window.location.pathname, button_area: areaOf(el) };
      if (text) {
        // Submit buttons, menu toggles and close buttons are not what brought the visitor to a form.
        const isControl = el.closest("form") || el.hasAttribute("aria-expanded") || /\b(close|open menu)\b/i.test(text);
        if (!isControl) rememberClick(click);
        (window as Window & { gtag?: (...args: unknown[]) => void }).gtag?.("event", "button_click", click);
      }

      const a = el.closest("a");
      if (!a) return;

      const href = a.getAttribute("href") ?? "";
      if (/^https?:/.test(href)) a.setAttribute("href", withCampaign(href));
      const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
      if (!gtag) return;

      if (href.startsWith("tel:")) {
        gtag("event", "phone_click", {
          phone_number: href.replace("tel:", "").trim(),
        });
      } else if (href.startsWith("mailto:")) {
        gtag("event", "email_click", { link_url: href });
      } else if (href.includes("wa.me") || href.includes("whatsapp.com")) {
        gtag("event", "whatsapp_click", {
          link_url: href,
        });
      }
    }

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);

  return null;
}
