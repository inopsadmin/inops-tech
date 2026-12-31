import type { NextConfig } from "next";
import { BGV_ON_SAMBAL, BGV_URL, SAMBAL_BGV_URL } from "./app/lib/bgvRouting";
import { movedPages } from "./app/lib/pageMigration";
import { EWA_REDIRECTS_ON, MOVED_BLOG_SLUGS, movedBlogUrl } from "./app/lib/blogMigration";

const staticAssetCache = "public, max-age=31536000, immutable";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  turbopack: {},
  compiler: {
    removeConsole:
      process.env.NODE_ENV === "production" ? { exclude: ["error", "warn"] } : false,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "www.elimparcial.com",
        pathname: "/resizer/**",
      },
    ],
  },
  experimental: {},
  async redirects() {
    return [
      // ── Pages moving to iddion.com (DEV-46, DEV-47); each one only when switched on ──
      ...Object.entries(movedPages)
        .filter(([, page]) => page.live)
        .map(([source, page]) => ({ source, destination: page.to, statusCode: 301 as const })),

      // ── CLMS → iddion.com (301) ────────────────────────────────────────
      // Kept first so www and legacy /clms URLs reach iddion.com in a single hop.
      { source: "/contract-labour-management", destination: "https://www.iddion.com/clms", statusCode: 301 },
      { source: "/clms", destination: "https://www.iddion.com/clms", statusCode: 301 },
      { source: "/contract-labour-management/:path+", destination: "https://www.iddion.com/clms/:path+", statusCode: 301 },
      { source: "/clms/modules/:slug", destination: "https://www.iddion.com/clms/iddion-regx-modules/:slug", statusCode: 301 },
      { source: "/clms/:path+", destination: "https://www.iddion.com/clms/:path+", statusCode: 301 },
      // Deploy only after https://www.iddion.com/pricing is live.
      { source: "/clms-pricing", destination: "https://www.iddion.com/pricing", statusCode: 301 },
      // Deploy only after https://www.iddion.com/worker-app is live.
      { source: "/mobile-app-attendance", destination: "https://www.iddion.com/worker-app", statusCode: 301 },
      // EWA category hub → sambal.work (301), off with the EWA posts (DEV-08)
      ...(EWA_REDIRECTS_ON ? [{ source: "/blog/category/ewa", destination: "https://www.sambal.work/blog", statusCode: 301 as const }] : []),
      // ── Blog posts → iddion.com / sambal.work (301), off until switched on in app/lib/blogMigration.ts
      ...MOVED_BLOG_SLUGS.map((slug) => ({ source: `/blog/${slug}`, destination: movedBlogUrl(slug), statusCode: 301 as const })),
      // Deploy only after https://www.iddion.com/risk-check is live.
      { source: "/services/clra-compliance-audit", destination: "https://www.iddion.com/risk-check", statusCode: 301 },
      // ── EWA / Salary++ → sambal.work (301) ──────────────────────────────
      // Kept above the host rule so www.inops.tech reaches sambal.work in a single hop.
      { source: "/earned-wage-access", destination: "https://www.sambal.work/salary-plus-plus", statusCode: 301 },
      { source: "/earned-wage-access/:path*", destination: "https://www.sambal.work/salary-plus-plus", statusCode: 301 },
      { source: "/early-wage-access", destination: "https://www.sambal.work/salary-plus-plus", statusCode: 301 },
      { source: "/early-wage-access/:path*", destination: "https://www.sambal.work/salary-plus-plus", statusCode: 301 },
      { source: "/solutions/ewa", destination: "https://www.sambal.work/salary-plus-plus", statusCode: 301 },
      { source: "/solutions/ewa/:path*", destination: "https://www.sambal.work/salary-plus-plus", statusCode: 301 },
      { source: "/ewa", destination: "https://www.sambal.work/salary-plus-plus", statusCode: 301 },
      { source: "/ewa/:path*", destination: "https://www.sambal.work/salary-plus-plus", statusCode: 301 },
      // ── Standalone BGV → sambal.work (301), off until DEV-41 (app/lib/bgvRouting.ts)
      ...(BGV_ON_SAMBAL
        ? ["/services/background-verification", "/services/bgv", "/services/bgv/:path*"].map((source) => ({ source, destination: SAMBAL_BGV_URL, statusCode: 301 as const }))
        : []),
      // ── HRIS → iddion.com (301) ────────────────────────────────────────
      // Kept above the host rule so www.inops.tech/hris reaches iddion.com in a single hop.
      { source: "/hris", destination: "https://www.iddion.com/hris", statusCode: 301 },
      // ── Canonical host: www → non-www ──────────────────────────────────
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.inops.tech" }],
        destination: "https://inops.tech/:path*",
        permanent: true,
      },
      // ── Old/duplicate URLs ─────────────────────────────────────────────
      // Removed page; iddion.com/clms is the closest match (contractor workforce).
      { source: "/services/industrial-manpower-supply", destination: "https://www.iddion.com/clms", statusCode: 301 },
      { source: "/payroll-solution", destination: "https://www.iddion.com/clms", statusCode: 301 },
      { source: "/payroll-solution/", destination: "https://www.iddion.com/clms", statusCode: 301 },
      { source: "/labour-management-system", destination: "https://www.iddion.com/clms", statusCode: 301 },
      { source: "/labour-management-system/", destination: "https://www.iddion.com/clms", statusCode: 301 },
      { source: "/biometric-reader", destination: "/biometric-devices", permanent: true },
      { source: "/face-based-access-control", destination: "/face-recognition-attendance", permanent: true },
      { source: "/face-based-access-control/:path*", destination: "/face-recognition-attendance/:path*", permanent: true },
      { source: "/solutions/labourmanagement", destination: "https://www.iddion.com/hris", statusCode: 301 },
      { source: "/solutions/labourmanagement/:path*", destination: "https://www.iddion.com/hris", statusCode: 301 },
      { source: "/solutions/payroll-solutions", destination: "https://www.iddion.com/clms", statusCode: 301 },
      { source: "/solutions/payroll-solutions/:path*", destination: "https://www.iddion.com/clms", statusCode: 301 },
      { source: "/cctv", destination: "/cctv-attendance", permanent: true },
      { source: "/solutions/time-and-attendance", destination: "/cctv-attendance", permanent: true },
      { source: "/solutions/time-and-attendance/:path*", destination: "/cctv-attendance", permanent: true },
      { source: "/solutions/canteen-management", destination: "/canteen-and-visitor", permanent: true },
      { source: "/solutions/canteen-management/:path*", destination: "/canteen-and-visitor", permanent: true },
      { source: "/product/biometric-access-control", destination: "/face-recognition-attendance", permanent: true },
      { source: "/product/biometric-access-control/:path*", destination: "/face-recognition-attendance", permanent: true },
      { source: "/product/turnstiles-access", destination: "/turnstiles-access", permanent: true },
      { source: "/product/turnstiles-access/:path*", destination: "/turnstiles-access", permanent: true },
      { source: "/product/accessories", destination: "/accessories", permanent: true },
      { source: "/product/accessories/:path*", destination: "/accessories", permanent: true },
      { source: "/mobile-app", destination: "https://www.iddion.com/worker-app", statusCode: 301 },
      { source: "/solutions/mobile-app", destination: "https://www.iddion.com/worker-app", statusCode: 301 },
      { source: "/solutions/mobile-app/:path*", destination: "https://www.iddion.com/worker-app", statusCode: 301 },
      { source: "/solutions/enterprise-solution", destination: "/enterprise-solution", permanent: true },
      { source: "/solutions/enterprise-solution/:path*", destination: "/enterprise-solution", permanent: true },
      { source: "/solutions/visitor-management", destination: "/visitor-management", permanent: true },
      { source: "/solutions/visitor-management/:path*", destination: "/visitor-management", permanent: true },
      {
        source: "/solutions/fixed-asset-management",
        destination: "/fixed-asset-management",
        permanent: true,
      },
      {
        source: "/solutions/fixed-asset-management/:path*",
        destination: "/fixed-asset-management",
        permanent: true,
      },
      // ── Broken redirect chain fixes ────────────────────────────────────
      { source: "/turnstiles", destination: "/turnstiles-access", permanent: true },
      { source: "/turnstiles/", destination: "/turnstiles-access", permanent: true },
      { source: "/services/bgv", destination: BGV_URL, permanent: true },
      { source: "/services/bgv/", destination: BGV_URL, permanent: true },
      { source: "/services/bgv/:path*", destination: BGV_URL, permanent: true },
      // ── Legacy WordPress-era URLs ──────────────────────────────────────
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/about-us/", destination: "/about", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/contact-us/", destination: "/contact", permanent: true },
      { source: "/services/", destination: "/services", permanent: true },
      { source: "/visitor-management-system", destination: "/visitor-management", permanent: true },
      { source: "/visitor-management-system/", destination: "/visitor-management", permanent: true },
      { source: "/time-and-attendance", destination: "/cctv-attendance", permanent: true },
      { source: "/time-and-attendance/", destination: "/cctv-attendance", permanent: true },
      { source: "/biometric-access-control", destination: "/face-recognition-attendance", permanent: true },
      { source: "/biometric-access-control/", destination: "/face-recognition-attendance", permanent: true },
      { source: "/product/turnstiles", destination: "/turnstiles-access", permanent: true },
      { source: "/product/turnstiles/:path*", destination: "/turnstiles-access", permanent: true },
      { source: "/tinker-series", destination: "/biometric-devices", permanent: true },
      { source: "/tinker-series/", destination: "/biometric-devices", permanent: true },
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/index.php", destination: "/", permanent: true },
      { source: "/blog/access-control-trends-2024", destination: "/turnstiles-access", permanent: true },
      { source: "/blog/access-control-trends-2024/", destination: "/turnstiles-access", permanent: true },
      // ── Case study PDF (PDF not yet uploaded — route to contact) ──────
      { source: "/case-studies/downloads/:path*", destination: "/contact", permanent: false },
      // ── Missing pages / asset aliases ─────────────────────────────────
      { source: "/blog/clms-vs-hrms", destination: "/blog/clms-vs-hrms-difference", permanent: true },
      { source: "/blog/clms-vs-hrms/", destination: "/blog/clms-vs-hrms-difference", permanent: true },
      { source: "/content-management-system", destination: "https://www.iddion.com/clms", statusCode: 301 },
      { source: "/content-management-system/", destination: "https://www.iddion.com/clms", statusCode: 301 },
      { source: "/favicon.ico", destination: "/favicon.png", permanent: false },
      { source: "/site.webmanifest", destination: "/manifest.webmanifest", permanent: false },
      // ── Merged blog posts ─────────────────────────────────────────────────────
      { source: "/blog/labour-management-system-software-guide", destination: "https://www.iddion.com/clms", statusCode: 301 },
      { source: "/blog/labour-management-system-software-guide/", destination: "https://www.iddion.com/clms", statusCode: 301 },
      // ── Dead WordPress blog posts → /blog ─────────────────────────────
      { source: "/top-8-access-control-technology-trends-for-2024", destination: "/blog/access-control-trends-manufacturing", permanent: true },
      { source: "/top-8-access-control-technology-trends-for-2024/", destination: "/blog/access-control-trends-manufacturing", permanent: true },
      { source: "/the-future-of-work-how-biometric-attendance-systems-are-shaping-the-workplace", destination: "/blog/biometric-attendance-future-of-work", permanent: true },
      { source: "/the-future-of-work-how-biometric-attendance-systems-are-shaping-the-workplace/", destination: "/blog/biometric-attendance-future-of-work", permanent: true },
      {
        source: "/maximizing-employee-efficiency-and-engagement-6-ways-hr-technology-drives-success",
        destination: "/blog/hr-technology-efficiency-engagement",
        permanent: true,
      },
      {
        source: "/maximizing-employee-efficiency-and-engagement-6-ways-hr-technology-drives-success/",
        destination: "/blog/hr-technology-efficiency-engagement",
        permanent: true,
      },
      {
        source: "/maximizing-employee-efficiency-and-engagement-6-ways-hr-technology-drives-success/feed",
        destination: "/blog/hr-technology-efficiency-engagement",
        permanent: true,
      },
      {
        source: "/maximizing-employee-efficiency-and-engagement-6-ways-hr-technology-drives-success/feed/",
        destination: "/blog/hr-technology-efficiency-engagement",
        permanent: true,
      },
      {
        source: "/maximizing-employee-efficiency-and-engagement-6-ways-hr-technology-drives-success/blog-details.html",
        destination: "/blog/hr-technology-efficiency-engagement",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/videos/:path*",
        headers: [{ key: "Cache-Control", value: staticAssetCache }],
      },
      {
        source: "/:path*.mp4",
        headers: [{ key: "Cache-Control", value: staticAssetCache }],
      },
      {
        source: "/clients/:path*",
        headers: [{ key: "Cache-Control", value: staticAssetCache }],
      },
      {
        source: "/logo.webp",
        headers: [{ key: "Cache-Control", value: staticAssetCache }],
      },
      {
        source: "/logo1.webp",
        headers: [{ key: "Cache-Control", value: staticAssetCache }],
      },
      {
        source: "/favicon.png",
        headers: [{ key: "Cache-Control", value: staticAssetCache }],
      },
      {
        source: "/favicon-16x16.png",
        headers: [{ key: "Cache-Control", value: staticAssetCache }],
      },
      {
        source: "/favicon-32x32.webp",
        headers: [{ key: "Cache-Control", value: staticAssetCache }],
      },
      {
        source: "/apple-touch-icon.png",
        headers: [{ key: "Cache-Control", value: staticAssetCache }],
      },
      {
        source: "/opengraph-image",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: staticAssetCache }],
      },
      {
        source: "/robots.txt",
        headers: [
          { key: "Content-Type", value: "text/plain; charset=utf-8" },
          { key: "Cache-Control", value: "public, max-age=3600" },
        ],
      },
      {
        source: "/sitemap.xml",
        headers: [
          { key: "Content-Type", value: "application/xml; charset=utf-8" },
          { key: "Cache-Control", value: "public, max-age=3600" },
        ],
      },
    ];
  },
};

export default nextConfig;
