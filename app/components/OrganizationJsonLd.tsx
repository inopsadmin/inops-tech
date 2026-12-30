import {
  CONTACT_EMAIL,
  FOUNDING_YEAR,
  OFFICE_ADDRESS,
  PHONE_E164,
  SITE_NAME,
  SOCIAL_LINKS,
  getSiteUrl,
  siteIconUrl,
} from "@/app/lib/site";
import { homeFaqItems } from "@/app/lib/homeFaqItems";
import { jsonLdScriptProps } from "@/app/lib/jsonLd";

/**
 * Site-wide `Organization` + `WebSite` JSON-LD.
 * Rule: state only what the homepage shows as text (FAQ, proof strip, footer).
 * Product and Service schema belongs on the individual product pages.
 */
export default function OrganizationJsonLd() {
  const siteUrl = getSiteUrl();

  const graph = [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: SITE_NAME,
      legalName: "InOps IT Solutions Pvt. Ltd.",
      url: siteUrl,
      logo: { "@type": "ImageObject", url: siteIconUrl() },
      /* The visible "How are InOps, Iddion and Sambal related?" answer, word for word. */
      description: homeFaqItems[0].answer,
      foundingDate: FOUNDING_YEAR,
      email: CONTACT_EMAIL,
      telephone: PHONE_E164,
      address: { "@type": "PostalAddress", ...OFFICE_ADDRESS },
      brand: [
        { "@type": "Brand", name: "Iddion RegX", url: "https://www.iddion.com" },
        { "@type": "Brand", name: "Sambal", url: "https://www.sambal.work" },
      ],
      sameAs: [SOCIAL_LINKS.linkedin, SOCIAL_LINKS.twitter, SOCIAL_LINKS.facebook],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: SITE_NAME,
      url: siteUrl,
      publisher: { "@id": `${siteUrl}/#organization` },
      inLanguage: "en-IN",
    },
  ];

  return <script {...jsonLdScriptProps({ "@context": "https://schema.org", "@graph": graph })} />;
}
