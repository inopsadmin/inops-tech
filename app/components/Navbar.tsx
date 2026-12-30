"use client";

import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import NavbarBrandLogo from "@/app/components/NavbarBrandLogo";
import EcosystemStrip from "@/app/components/EcosystemStrip";
import { ResourcesMegaMenuDesktop, ResourcesMegaMenuMobile } from "./ResourcesMegaMenu";
import { navMenus, type NavMenu } from "@/app/lib/navMenus";

const RESOURCES = "Resources";

function pathUsesSolidNavBar(path: string) {
  return (
    path.startsWith("/contact") ||
    path.startsWith("/about") ||
    path.startsWith("/product") ||
    path.startsWith("/blog") ||
    path.startsWith("/brochures") ||
    path.startsWith("/canteen-and-visitor") ||
    path.startsWith("/cctv-attendance") ||
    path.startsWith("/enterprise-solution") ||
    path.startsWith("/fixed-asset-management") ||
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
    path.startsWith("/glossary") ||
    path.startsWith("/research-insights") ||
    path.startsWith("/case-studies")
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  );
}

function MenuLinks({ menu, onNavigate }: { menu: NavMenu; onNavigate: () => void }) {
  return (
    <>
      {menu.groups.map((group, i) => (
        <div key={group.heading ?? i} className="min-w-[14rem] py-1">
          {group.heading ? <p className="px-4 py-1 text-xs font-semibold uppercase tracking-wider text-slate-400">{group.heading}</p> : null}
          {group.links.map((link) => (
            <Link key={link.label} href={link.href} onClick={onNavigate} className="block px-4 py-2 text-sm !text-slate-700 hover:bg-blue-50 hover:!text-blue-700">
              {link.label}
            </Link>
          ))}
        </div>
      ))}
    </>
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
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpenDropdown(null);
      setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  const closeAll = () => {
    setOpenDropdown(null);
    setMobileOpen(false);
  };
  const itemClass = `flex items-center gap-1 whitespace-nowrap rounded-lg px-3 py-2.5 text-[0.95rem] font-medium transition-colors xl:px-4 xl:text-base ${
    scrolled ? "text-gray-600 hover:bg-gray-100 hover:text-gray-900" : "text-white hover:bg-white/10"
  }`;
  const iconButtonClass = `flex min-h-11 min-w-11 items-center justify-center rounded-full border shadow-sm lg:hidden ${
    scrolled ? "border-gray-200 bg-white text-gray-600" : "border-white/40 bg-white/10 text-white"
  }`;

  const dropdownProps = (label: string) => ({
    className: "relative",
    onMouseEnter: () => setOpenDropdown(label),
    onMouseLeave: () => setOpenDropdown(null),
    onBlur: (e: React.FocusEvent<HTMLDivElement>) => {
      if (!e.currentTarget.contains(e.relatedTarget)) setOpenDropdown(null);
    },
  });
  const trigger = (label: string) => (
    <button
      type="button"
      className={itemClass}
      aria-expanded={openDropdown === label}
      aria-haspopup="true"
      onClick={() => setOpenDropdown(label)}
    >
      {label}
      <Chevron open={openDropdown === label} />
    </button>
  );

  return (
    <>
      <header
        style={{ position: navStaticHero ? "relative" : "fixed" }}
        className={`navbar-fixed-header flex h-[var(--home-nav-offset)] w-full shrink-0 flex-col border-b !p-0 font-sans transition-colors ${
          scrolled ? "border-black/[0.06] bg-white/[0.98] shadow-sm backdrop-blur-md" : "border-transparent bg-transparent"
        }`}
      >
        <EcosystemStrip />
        <div className="mx-auto flex min-h-0 w-full max-w-[calc(80rem+6rem)] flex-1 items-center justify-between gap-3 px-6 lg:px-12">
          <Link href="/" className="navbar-brand-link block shrink-0" aria-label="InOps Solutions home">
            <NavbarBrandLogo className={scrolled ? "" : "drop-shadow-[0_0_12px_rgba(255,255,255,0.35)]"} />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {navMenus.map((menu) => (
              <div key={menu.label} {...dropdownProps(menu.label)}>
                {trigger(menu.label)}
                {/* Always rendered so the links are crawlable; hidden until opened. */}
                <div className={`absolute left-0 top-full z-[100] pt-1 ${openDropdown === menu.label ? "block" : "hidden"}`}>
                  <div className="flex gap-2 rounded-xl border border-slate-200 bg-white p-1 shadow-lg">
                    <MenuLinks menu={menu} onNavigate={closeAll} />
                  </div>
                </div>
              </div>
            ))}
            <Link href="/about" className={itemClass}>
              About
            </Link>
            <div {...dropdownProps(RESOURCES)}>
              {trigger(RESOURCES)}
              {openDropdown === RESOURCES ? <ResourcesMegaMenuDesktop menuId="nav-resources-menu-panel" onNavigate={closeAll} /> : null}
            </div>
          </nav>

          <div className="flex items-center gap-2">
            <button type="button" className={iconButtonClass} aria-label="Open menu" aria-expanded={mobileOpen} onClick={() => setMobileOpen(true)}>
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <Link
              href="/contact"
              className={`hidden items-center rounded-full px-5 py-2.5 text-sm font-semibold sm:inline-flex ${
                scrolled ? "bg-blue-500 !text-white hover:bg-blue-600" : "border-2 border-white text-white hover:bg-white hover:text-gray-900"
              }`}
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {mobileOpen ? (
        <div className="fixed inset-0 z-[130] lg:hidden">
          <button type="button" aria-label="Close menu overlay" className="absolute inset-0 bg-gray-900/30" onClick={closeAll} />
          <aside className="absolute right-0 top-0 flex h-[100dvh] w-[88vw] max-w-sm flex-col bg-white shadow-xl">
            <div className="flex shrink-0 items-center justify-between border-b border-gray-100 px-5 py-4">
              <span className="text-sm font-semibold text-gray-800">Menu</span>
              <button type="button" className="flex min-h-11 min-w-11 items-center justify-center rounded-full border border-gray-200 text-xl text-gray-600" aria-label="Close menu" onClick={closeAll}>
                ×
              </button>
            </div>
            <nav className="min-h-0 flex-1 space-y-2 overflow-y-auto overscroll-y-contain bg-gray-50 px-5 py-4" aria-label="Primary mobile">
              {navMenus.map((menu) => (
                <details key={menu.label} className="rounded-xl border border-gray-200 bg-white">
                  <summary className="cursor-pointer px-4 py-3 text-sm font-semibold text-gray-800">{menu.label}</summary>
                  <div className="pb-2">
                    <MenuLinks menu={menu} onNavigate={closeAll} />
                  </div>
                </details>
              ))}
              <Link href="/about" onClick={closeAll} className="block rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold !text-gray-800">
                About
              </Link>
              <details className="rounded-xl border border-gray-200 bg-white">
                <summary className="cursor-pointer px-4 py-3 text-sm font-semibold text-gray-800">{RESOURCES}</summary>
                <ResourcesMegaMenuMobile onNavigate={closeAll} />
              </details>
              <Link href="/contact" onClick={closeAll} className="block rounded-xl bg-blue-600 px-4 py-3 text-center text-sm font-semibold !text-white">
                Get Started
              </Link>
            </nav>
          </aside>
        </div>
      ) : null}
      {pathname === "/" && scrolled ? <div className="h-[var(--home-nav-offset)] w-full shrink-0" aria-hidden /> : null}
    </>
  );
}
