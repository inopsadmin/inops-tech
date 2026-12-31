"use client";

import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import NavbarBrandLogo from "@/app/components/NavbarBrandLogo";
import Link from "next/link";
import { usePathname } from "next/navigation";
import EcosystemStrip from "@/app/components/EcosystemStrip";
import { motion, AnimatePresence } from "framer-motion";
import { HeaderMegaMenuDesktop, HeaderMegaMenuMobile } from "./HeaderMegaMenu";
import { navMenus, resourcesMenu, type NavMenu } from "@/app/lib/navMenus";

type NavItem = { label: string; href: string } | { label: string; menu: NavMenu };

const navItems: NavItem[] = [
  ...navMenus.map((menu) => ({ label: menu.label, menu })),
  { label: "About", href: "/about" },
  { label: resourcesMenu.label, menu: resourcesMenu },
];

const menuId = (label: string) => `nav-menu-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
const headerTransition = { type: "tween" as const, duration: 0.45, ease: [0.33, 1, 0.68, 1] as const };
const linkStagger = 0.05;

function Chevron({ open }: { open: boolean }) {
  return (
    <svg className={`h-4 w-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  );
}

function pathUsesSolidNavBar(path: string) {
  return (
    path.startsWith("/contact") ||
    path.startsWith("/services") ||
    path.startsWith("/all-pages") ||
    path.startsWith("/earned-wage-access") ||
    path.startsWith("/about") ||
    path.startsWith("/product") ||
    path.startsWith("/blog") ||
    path.startsWith("/brochures") ||
    path.startsWith("/canteen-and-visitor") ||
    path.startsWith("/cctv-attendance") ||
    path.startsWith("/contract-labour-management") ||
    path.startsWith("/enterprise-solution") ||
    path.startsWith("/earned-wage-access") ||
    path.startsWith("/fixed-asset-management") ||
    path.startsWith("/hris") ||
    path.startsWith("/mobile-app-attendance") ||
    path.startsWith("/visitor-management") ||
    path.startsWith("/accessories") ||
    path.startsWith("/face-recognition-attendance") ||
    path.startsWith("/turnstiles-access") ||
    path.startsWith("/boom-barrier") ||
    path.startsWith("/warehouse-management") ||
    path.startsWith("/delivery-management") ||
    path.startsWith("/order-management") ||
    path.startsWith("/biometric-devices") ||
    path.startsWith("/self-service-kiosk") ||
    path.startsWith("/brands/zkteco") ||
    path.startsWith("/clms-pricing") ||
    path.startsWith("/glossary") ||
    path.startsWith("/research-insights") ||
    path.startsWith("/case-studies")
  );
}

export default function Navbar() {
  const pathname = usePathname();
  /** White bar + fixed sticky (true after home hero ends, or inner pages after small scroll). */
  const [scrolled, setScrolled] = useState(() => pathUsesSolidNavBar(pathname));
  /** Home only: navbar in document flow while hero is on screen ,  scrolls up with the page. */
  const [navStaticHero, setNavStaticHero] = useState(pathname === "/");
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);

  const resolveHref = (_itemLabel: string, raw: string) => {
    const key = raw.trim();
    return `#${key.toLowerCase().replace(/\s+/g, "-")}`;
  };

const updateNavLayout = useCallback(() => {
    if (pathUsesSolidNavBar(pathname)) {
      setScrolled(true);
      setNavStaticHero(false);
      return;
    }

    if (pathname === "/") {
      const hero = document.getElementById("home-hero");
      if (hero) {
        const pastHero = hero.getBoundingClientRect().bottom <= 0;
        setScrolled(pastHero);
        setNavStaticHero(!pastHero);
        return;
      }
    }
    setScrolled(window.scrollY > 24);
    setNavStaticHero(false);
  }, [pathname]);

  useLayoutEffect(() => {
    updateNavLayout();
  }, [updateNavLayout]);

  useEffect(() => {
    window.addEventListener("scroll", updateNavLayout, { passive: true });
    window.addEventListener("resize", updateNavLayout, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateNavLayout);
      window.removeEventListener("resize", updateNavLayout);
    };
  }, [updateNavLayout]);

  useEffect(() => {
    if (!mobileOpen) setMobileSection(null);
  }, [mobileOpen]);

  useEffect(() => {
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  const itemClass = `flex items-center gap-1 whitespace-nowrap rounded-lg px-2 py-2.5 text-sm font-medium transition-colors xl:px-4 xl:text-base 2xl:px-5 2xl:py-3 ${
    scrolled ? "!text-gray-600 hover:bg-gray-100 hover:!text-gray-900" : "!text-white hover:bg-white/10"
  }`;

  return (
    <>
    <motion.header
      initial={false}
      style={{
        position: navStaticHero ? "static" : "fixed",
        ...(navStaticHero ? {} : { top: 0, left: 0, right: 0 }),
      }}
      animate={{
        backgroundColor: scrolled ? "rgba(255, 255, 255, 0.98)" : "rgba(0, 0, 0, 0)",
        backdropFilter: scrolled ? "blur(12px)" : "blur(0px)",
        borderBottomColor: scrolled ? "rgba(0, 0, 0, 0.06)" : "rgba(255, 255, 255, 0)",
        boxShadow: scrolled ? "0 1px 3px 0 rgba(0,0,0,0.06)" : "0 0 0 0 transparent",
      }}
      transition={headerTransition}
      className={`navbar-fixed-header flex h-[var(--home-nav-offset)] w-full shrink-0 flex-col overflow-visible border-b border-transparent !p-0 font-sans ${navStaticHero ? "relative" : ""}`}
    >
      <EcosystemStrip />
      <div className="mx-auto flex min-h-0 w-full min-w-0 max-w-[calc(80rem+6rem)] flex-1 items-center justify-between gap-2 px-6 lg:px-12 xl:gap-3 2xl:gap-4">
        <motion.div
          className="min-w-0 shrink-0"
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <Link
            href="/"
            className={`navbar-brand-link block shrink-0 transition-opacity duration-300 hover:opacity-90 ${scrolled ? "opacity-90" : "opacity-95"}`}
            aria-label="InOps Solutions home"
          >
            <NavbarBrandLogo
              className={scrolled ? "" : "drop-shadow-[0_0_12px_rgba(255,255,255,0.35)]"}
            />
          </Link>
        </motion.div>

        <nav className="hidden items-center gap-0.5 self-stretch lg:flex xl:gap-2 2xl:gap-4" aria-label="Primary">
          {navItems.map((item, i) => (
            <motion.div
              key={item.label}
              className={"menu" in item ? "h-full" : ""}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08 + i * linkStagger, ease: "easeOut" }}
            >
              {"menu" in item ? (
                <div
                  className={`flex h-full items-center ${item.menu === resourcesMenu ? "relative" : ""}`}
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget)) setOpenDropdown(null);
                  }}
                >
                  <button
                    type="button"
                    className={itemClass}
                    aria-expanded={openDropdown === item.label}
                    aria-haspopup="true"
                    aria-controls={menuId(item.label)}
                    onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                  >
                    {item.label}
                    <Chevron open={openDropdown === item.label} />
                  </button>
                  <HeaderMegaMenuDesktop menu={item.menu} menuId={menuId(item.label)} open={openDropdown === item.label} alignRight={item.menu === resourcesMenu} onNavigate={() => setOpenDropdown(null)} />
                </div>
              ) : (
                <Link href={item.href} className={itemClass}>
                  {item.label}
                </Link>
              )}
            </motion.div>
          ))}
        </nav>

        <motion.div
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.2, ease: "easeOut" }}
          className="flex items-center gap-2"
        >
          <motion.button
            type="button"
            className={`flex min-h-11 min-w-11 items-center justify-center rounded-full border shadow-sm transition-colors lg:hidden ${
              scrolled ? "border-gray-200 bg-white text-gray-600 hover:bg-gray-50 hover:border-blue-200 hover:text-blue-600" : "border-white/40 bg-white/10 text-white hover:bg-white/20"
            }`}
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </motion.button>
          <Link href="/contact" aria-label="Contact us">
            <motion.span
              className={`flex min-h-11 min-w-11 items-center justify-center rounded-full border shadow-sm transition-colors lg:hidden ${
                scrolled ? "border-gray-200 bg-white text-gray-600 hover:bg-gray-50 hover:border-blue-200 hover:text-blue-600" : "border-white/40 bg-white/10 text-white hover:bg-white/20"
              }`}
              aria-hidden
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </motion.span>
          </Link>
          <Link href="/contact">
            <motion.span
              className={`hidden lg:inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold shadow-sm transition-all xl:px-5 xl:py-2.5 xl:text-[0.96rem] 2xl:px-6 2xl:py-3 2xl:text-base ${
                scrolled ? "bg-blue-500 text-white hover:bg-blue-600 hover:shadow-md" : "border-2 border-white text-white hover:bg-white hover:text-gray-900"
              }`}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              Get Started
            </motion.span>
          </Link>
        </motion.div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close menu overlay"
              className="fixed inset-0 z-50 bg-gray-900/20 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              className="fixed right-0 top-0 z-50 flex h-[100dvh] max-h-[100dvh] w-[88vw] max-w-sm flex-col border-l border-gray-200 bg-white shadow-xl lg:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.25, ease: [0.33, 1, 0.68, 1] as const }}
            >
              <div className="flex shrink-0 items-center justify-between border-b border-gray-100 px-5 py-4">
                <span className="text-sm font-semibold tracking-wide text-gray-800">Menu</span>
                <button
                  type="button"
                  className="flex min-h-11 min-w-11 items-center justify-center rounded-full border border-gray-200 bg-gray-50 text-gray-600 hover:bg-gray-100"
                  aria-label="Close menu"
                  onClick={() => setMobileOpen(false)}
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="min-h-0 flex-1 overflow-y-auto overscroll-y-contain bg-gray-50/80 px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
                <div className="space-y-2">
                  {navItems.map((item) => {
                    if (!("menu" in item)) {
                      return (
                        <Link
                          key={item.label}
                          href={item.href}
                          className="flex items-center justify-between rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-800 shadow-sm"
                          onClick={() => setMobileOpen(false)}
                        >
                          {item.label}
                          <span className="text-gray-400" aria-hidden>
                            →
                          </span>
                        </Link>
                      );
                    }
                    const isOpen = mobileSection === item.label;
                    return (
                      <div key={item.label} className="rounded-xl border border-gray-200 bg-white shadow-sm">
                        <button
                          type="button"
                          className="flex w-full items-center justify-between px-4 py-3 text-sm font-semibold text-gray-800"
                          aria-expanded={isOpen}
                          onClick={() => setMobileSection((prev) => (prev === item.label ? null : item.label))}
                        >
                          {item.label}
                          <Chevron open={isOpen} />
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2, ease: "easeOut" }}
                              className="overflow-hidden"
                            >
                              <HeaderMegaMenuMobile menu={item.menu} onNavigate={() => setMobileOpen(false)} />
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>

                <Link
                  href="/all-pages"
                  className="mt-4 flex items-center justify-between rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-700 shadow-sm hover:border-blue-200 hover:bg-blue-50/50"
                  onClick={() => setMobileOpen(false)}
                >
                  All Pages
                  <span className="text-gray-400" aria-hidden>
                    →
                  </span>
                </Link>

                <Link
                  href="/contact"
                  className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-blue-500 px-4 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-blue-600"
                  onClick={() => setMobileOpen(false)}
                >
                  Get Started
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </motion.header>
    {pathname === "/" && scrolled ? <div className="h-[var(--home-nav-offset)] w-full shrink-0" aria-hidden /> : null}
    </>
  );
}