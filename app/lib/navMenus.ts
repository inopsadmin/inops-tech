import { pageUrl } from "@/app/lib/pageMigration";
import { BGV_URL } from "@/app/lib/bgvRouting";

export type NavLink = { label: string; href: string };
export type NavGroup = { heading?: string; links: NavLink[] };
export type NavMenu = { label: string; groups: NavGroup[] };

export const ecosystemLinks: NavLink[] = [
  { label: "Iddion RegX CLMS", href: "https://www.iddion.com/clms" },
  { label: "Iddion HRIS", href: "https://www.iddion.com/hris" },
  { label: "Sambal", href: "https://www.sambal.work/salary-plus-plus" },
];

export const navMenus: NavMenu[] = [
  {
    label: "Products",
    groups: [
      {
        links: [
          { label: "Face Readers", href: "/face-recognition-attendance" },
          { label: "Turnstiles & Access Control", href: "/turnstiles-access" },
          { label: "Boom Barriers", href: "/boom-barrier" },
          { label: "Biometric Devices", href: "/biometric-devices" },
          { label: "OptiCam CCTV", href: "/cctv-attendance" },
          { label: "Visitor Management", href: "/visitor-management" },
          { label: "Self-Service Kiosks", href: "/self-service-kiosk" },
          { label: "Accessories", href: "/accessories" },
          { label: "Canteen & Visitor", href: "/canteen-and-visitor" },
        ],
      },
    ],
  },
  {
    label: "Site Ops",
    groups: [
      {
        heading: "Operations",
        links: [
          { label: "Enterprise Solution", href: "/enterprise-solution" },
          { label: "Identity & Face Solution", href: "/identity-and-face-solution" },
          { label: "Fixed Asset Management", href: "/fixed-asset-management" },
          { label: "Warehouse Management", href: "/warehouse-management" },
          { label: "Delivery Management", href: "/delivery-management" },
          { label: "Order Management", href: "/order-management" },
        ],
      },
      {
        heading: "Industries",
        links: [
          { label: "Manufacturing", href: pageUrl("/industry/manufacturing") },
          { label: "Automotive", href: pageUrl("/industry/automotive") },
          { label: "Electronics", href: pageUrl("/industry/electronics") },
          { label: "Logistics", href: pageUrl("/industry/logistics") },
          { label: "Pharma", href: pageUrl("/industry/pharma") },
        ],
      },
    ],
  },
  {
    label: "AMC & Audits",
    groups: [
      {
        links: [
          { label: "Biometric AMC", href: "/services/biometric-amc" },
          { label: "Biometric Database Audit", href: "/services/biometric-database-audit" },
          { label: "CLRA Compliance Audit", href: "https://www.iddion.com/risk-check" },
          { label: "Background Verification", href: BGV_URL },
          { label: "All Services", href: "/services" },
        ],
      },
    ],
  },
  { label: "Group Platforms", groups: [{ links: ecosystemLinks }] },
];
