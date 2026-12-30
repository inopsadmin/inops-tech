import BreadcrumbJsonLd from "@/app/components/BreadcrumbJsonLd";
import { boomBarrierFaqItems } from "@/app/lib/boomBarrier";
import { jsonLdScriptProps } from "@/app/lib/jsonLd";
import { routeMetadata } from "@/app/lib/seoMetadata";
import { getSiteUrl } from "@/app/lib/site";
import type { Metadata } from "next";

const PAGE_DESCRIPTION =
  "Boom barriers for factory and warehouse gates with RFID or ANPR vehicle access, installation and annual maintenance from InOps across India.";

export const metadata: Metadata = routeMetadata({
  title: "Boom Barriers for Factories & Warehouses | InOps",
  description: PAGE_DESCRIPTION,
  path: "/boom-barrier",
  extraKeywords: ["boom barrier for factory gate", "ANPR boom barrier", "RFID boom barrier India"],
});

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Boom Barriers for Factory & Warehouse Gates",
  description: PAGE_DESCRIPTION,
  url: `${getSiteUrl()}/boom-barrier`,
  areaServed: { "@type": "Country", name: "India" },
  provider: { "@id": `${getSiteUrl()}/#organization` },
};

export default function BoomBarrierLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbJsonLd path="/boom-barrier" faqItems={boomBarrierFaqItems} />
      <script {...jsonLdScriptProps(serviceSchema)} />
      {children}
    </>
  );
}
