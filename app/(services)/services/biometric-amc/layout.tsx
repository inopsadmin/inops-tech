/**
 * /services/biometric-amc
 *
 * Serves both organic search and paid search (eSSL / ZKTeco / Realtime brand terms
 * + AMC/service/repair modifiers). Page has strong content (FAQs, SLA stats,
 * schema-ready structure) — indexed for organic reach.
 */

import SolutionSchemaInjector from "@/app/components/SolutionSchemaInjector";
import { routeMetadata } from "@/app/lib/seoMetadata";
import { biometricAmcFaqItems } from "@/app/lib/biometricAmcFaqItems";
import { jsonLdScriptProps } from "@/app/lib/jsonLd";
import { getSiteUrl } from "@/app/lib/site";
import type { Metadata } from "next";

const PAGE_TITLE = "Biometric AMC & Repair Services | ZKTeco, eSSL | InOps";
const PAGE_DESCRIPTION =
  "SLA-backed AMC and repair for eSSL, ZKTeco, and Realtime biometric devices — face terminals, fingerprint readers, and RFID access hardware. Multi-site, single-vendor service across India.";

export const metadata: Metadata = routeMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/services/biometric-amc",
});

/* Name and description match the page's visible hero text. */
const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Biometric Device AMC Services Across India",
  description:
    "SLA-backed biometric AMC across every site — preventive maintenance, remote monitoring, and on-site engineers under one contract.",
  url: `${getSiteUrl()}/services/biometric-amc`,
  areaServed: { "@type": "Country", name: "India" },
  provider: { "@id": `${getSiteUrl()}/#organization` },
};

export default function BiometricAmcLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SolutionSchemaInjector
        path="/services/biometric-amc"
        pageTitle={PAGE_TITLE}
        pageDescription={PAGE_DESCRIPTION}
        faqItems={biometricAmcFaqItems}
      />
      <script {...jsonLdScriptProps(serviceSchema)} />
      {children}
    </>
  );
}
