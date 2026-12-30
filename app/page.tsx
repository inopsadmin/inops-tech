import type { Metadata } from "next";
import HomePageClient from "@/app/HomePageClient";
import FAQPageJsonLd from "@/app/components/FAQPageJsonLd";
import { homeFaqItems } from "@/app/lib/homeFaqItems";
import { HOME_PAGE_TITLE } from "@/app/lib/site";

export const metadata: Metadata = {
  title: HOME_PAGE_TITLE,
};

/**
 * Server shell: homepage metadata comes from root `layout.tsx`;
 * Only the FAQPage JSON-LD is page-specific; Organization and WebSite come from the root layout.
 */
export default function HomePage() {
  return (
    <>
      <FAQPageJsonLd items={homeFaqItems} />
      <HomePageClient />
    </>
  );
}
