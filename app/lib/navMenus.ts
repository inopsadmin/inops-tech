import { pageUrl } from "@/app/lib/pageMigration";
import { BGV_URL } from "@/app/lib/bgvRouting";

export type NavLink = { label: string; href: string; description?: string; icon?: string };
export type NavGroup = { heading: string; links: NavLink[] };
export type NavFeature = { badge: string; icon: string; title: string; description: string; cta: NavLink; question: string; action: NavLink };
export type NavMenu = { label: string; groups: NavGroup[]; feature?: NavFeature };

export const ecosystemLinks: NavLink[] = [
  { label: "Iddion RegX CLMS", href: "https://www.iddion.com/clms", icon: "people", description: "Contract labour, gate & compliance" },
  { label: "Iddion HRIS", href: "https://www.iddion.com/hris", icon: "document", description: "Employee records, leave & payroll" },
  { label: "Sambal", href: "https://www.sambal.work/salary-plus-plus", icon: "wallet", description: "Earned wage access & BGV" },
];

export const navMenus: NavMenu[] = [
  {
    label: "Products",
    groups: [
      {
        heading: "Gate & Biometric Hardware",
        links: [
          { label: "Face Readers", href: "/face-recognition-attendance", icon: "face", description: "IP65 contactless gate terminals" },
          { label: "QR, RFID & Biometric Readers", href: "/biometric-devices", icon: "qr", description: "Contactless QR, RFID & multi-modal" },
          { label: "Turnstiles & Barriers", href: "/turnstiles-access", icon: "turnstile", description: "Tripod, full-height & flap lanes" },
          { label: "Boom Barriers", href: "/boom-barrier", icon: "boom", description: "Automated vehicle & dock entry" },
        ],
      },
      {
        heading: "Kiosks, Facility & Parts",
        links: [
          { label: "Self-Service Kiosks", href: "/self-service-kiosk", icon: "kiosk", description: "Shop-floor HR & onboarding" },
          { label: "Visitor Management", href: "/visitor-management", icon: "visitor", description: "Digital passes & host approvals" },
          { label: "Canteen Management", href: "/canteen-and-visitor", icon: "canteen", description: "Meal counting & coupons" },
          { label: "Access Accessories", href: "/accessories", icon: "lock", description: "Maglocks, exit buttons & cards" },
        ],
      },
    ],
    feature: {
      badge: "Featured retrofit",
      icon: "cctv",
      title: "OptiCam CCTV Attendance",
      description: "Turn existing IP cameras into contactless attendance with ~45% lower Capex.",
      cta: { label: "Explore OptiCam", href: "/cctv-attendance" },
      question: "Not sure what fits?",
      action: { label: "Book a Site Audit", href: "/contact" },
    },
  },
  {
    label: "Site Ops",
    groups: [
      {
        heading: "Operations",
        links: [
          { label: "Enterprise Solution", href: "/enterprise-solution", icon: "building", description: "Enterprise-wide asset visibility" },
          { label: "Identity & Face Solution", href: "/identity-and-face-solution", icon: "id", description: "Identity for attendance & access" },
          { label: "Fixed Asset Management", href: "/fixed-asset-management", icon: "box", description: "Device fleet & asset tracking" },
          { label: "Warehouse Management", href: "/warehouse-management", icon: "warehouse", description: "Barcode scanning & inventory" },
          { label: "Delivery Management", href: "/delivery-management", icon: "truck", description: "Route planning & visibility" },
          { label: "Order Management", href: "/order-management", icon: "clipboard", description: "Order processing & returns" },
        ],
      },
      {
        heading: "Industries",
        links: [
          { label: "Manufacturing", href: pageUrl("/industry/manufacturing"), icon: "factory", description: "Contractor & gate compliance" },
          { label: "Automotive", href: pageUrl("/industry/automotive"), icon: "car", description: "Shift compliance & access control" },
          { label: "Electronics", href: pageUrl("/industry/electronics"), icon: "chip", description: "Cleanroom access & seasonal hiring" },
          { label: "Logistics", href: pageUrl("/industry/logistics"), icon: "boxes", description: "Multi-location attendance & zones" },
          { label: "Pharma", href: pageUrl("/industry/pharma"), icon: "pill", description: "Cleanroom access & audit readiness" },
        ],
      },
    ],
  },
  {
    label: "AMC & Audits",
    groups: [
      {
        heading: "AMC & Audits",
        links: [
          { label: "Biometric AMC", href: "/services/biometric-amc", icon: "wrench", description: "SLA-backed pan-India cover" },
          { label: "Biometric Database Audit", href: "/services/biometric-database-audit", icon: "database", description: "Ghost & duplicate record cleanup" },
          { label: "CLRA Compliance Audit", href: "https://www.iddion.com/risk-check", icon: "shield", description: "Licence & register checks" },
          { label: "Background Verification", href: BGV_URL, icon: "verify", description: "Checks for frontline workers" },
          { label: "All Services", href: "/services", icon: "grid", description: "See every service" },
        ],
      },
    ],
  },
  { label: "Group Platforms", groups: [{ heading: "Group Platforms", links: ecosystemLinks }] },
];

/** Shown after "About" in the header. */
export const resourcesMenu: NavMenu = {
  label: "Resources",
  groups: [
    { heading: "Evaluate", links: [{ label: "Case Studies", href: "/case-studies", icon: "chart", description: "Results from Indian plants" }] },
    { heading: "Learn", links: [{ label: "Blog", href: "/blog", icon: "document", description: "Guides for plant HR and compliance" }] },
  ],
};
