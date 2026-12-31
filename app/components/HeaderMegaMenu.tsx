"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { NavLink, NavMenu } from "@/app/lib/navMenus";

/** Line icons named by the `icon` field in app/lib/navMenus.ts. */
const ICONS: Record<string, string> = {
  face: "M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  qr: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h3v3h-3zM20 14v.01M20 20v.01M17 20v.01",
  turnstile: "M5 21V4h4v17M19 21V4h-4v17M9 10h6",
  boom: "M5 21v-9M3 21h4M5 12l16-6M10 10.1l1 2.6M15 8.3l1 2.6",
  kiosk: "M6 3h12v11H6zM12 14v7M8 21h8M10 7h4",
  visitor: "M3 5h18v14H3zM8.5 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM5.5 16a3 3 0 0 1 6 0M14 10h4M14 14h4",
  canteen: "M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21V3c-3 2-3 8 0 10",
  lock: "M7 3h10a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM12 14a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z",
  cctv: "M3 7l14 4-2 5-12-4zM17 11l4 1-1 4-4-1M7 14v5H3",
  building: "M4 21V4h10v17M14 9h6v12M3 21h18M8 8h2M8 12h2M8 16h2",
  id: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM3 20a6 6 0 0 1 12 0M15 11l2 2 4-4",
  box: "M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9",
  warehouse: "M3 21V9l9-5 9 5v12M7 21v-8h10v8M7 17h10",
  truck: "M2 6h11v10H2zM13 9h4l4 4v3h-8M6 19.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM17 19.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z",
  clipboard: "M8 4H5v17h14V4h-3M8 3h8v4H8zM8 13l2 2 4-4",
  factory: "M3 21V10l6 4v-4l6 4V4h4l2 17zM7 18h2M12 18h2",
  car: "M4 16v-4l2-5h12l2 5v4zM4 12h16M7 16v3M17 16v3",
  chip: "M6 6h12v12H6zM10 10h4v4h-4zM9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4",
  boxes: "M3 9h8v8H3zM13 5h8v12h-8zM3 21h18",
  pill: "M10.5 20.5a5 5 0 0 1-7-7l10-10a5 5 0 0 1 7 7zM8.5 8.5l7 7",
  wrench: "M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-3-3z",
  database: "M12 8c4.4 0 8-1.1 8-2.5S16.4 3 12 3 4 4.1 4 5.5 7.6 8 12 8zM4 5.5v13C4 19.9 7.6 21 12 21s8-1.1 8-2.5v-13M4 12c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5",
  shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4",
  verify: "M10 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM4 20a6 6 0 0 1 11-3.3M15 17l2 2 4-4",
  grid: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  people: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 19a6 6 0 0 1 12 0M16 5.5a3 3 0 0 1 0 5.5M18 14a6 6 0 0 1 3 5",
  document: "M6 3h9l4 4v14H6zM14 3v5h5M9 13h6M9 17h6",
  wallet: "M3 7h18v12H3zM3 7l13-4v4M16 13h2",
  chart: "M4 4v16h16M8 16v-4M12 16V8M16 16v-6",
};

function Icon({ name, className }: { name?: string; className: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={ICONS[name ?? ""] ?? "M9 6l6 6-6 6"} />
    </svg>
  );
}

/** Art for the featured card: a wall-mounted bullet CCTV camera. */
function CameraArt({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 96 80" fill="none" stroke="#475569" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {/* wall plate and arm */}
      <rect x="6" y="44" width="9" height="30" rx="2.5" fill="#cbd5e1" />
      <path d="M15 56h17l8-14 10 5-10 17a4 4 0 0 1-3.5 2H15z" fill="#e2e8f0" />
      <g transform="rotate(18 52 30)">
        {/* body, sun hood and lens */}
        <rect x="20" y="18" width="56" height="27" rx="7" fill="#f1f5f9" />
        <path d="M17 22c0-6 4-10 10-10h48c5 0 9 3 10 8H26c-4 0-7 1-9 2z" fill="#cbd5e1" />
        <rect x="72" y="20" width="14" height="25" rx="5" fill="#94a3b8" />
        <ellipse cx="82" cy="32.5" rx="5" ry="9" fill="#334155" />
        <circle cx="83" cy="29.5" r="1.8" fill="#e2e8f0" stroke="none" />
        <path d="M28 37h22" />
        <circle cx="64" cy="37" r="2" fill="#0f7c8c" stroke="none" />
      </g>
    </svg>
  );
}

const headingClass = "text-xs font-semibold uppercase tracking-[0.08em] text-slate-500";

function MenuItem({ link, onNavigate }: { link: NavLink; onNavigate: () => void }) {
  return (
    <Link href={link.href} onClick={onNavigate} className="group flex items-center gap-3 rounded-xl p-2.5 transition-colors hover:bg-[#e6f7fb]">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-[#0f7c8c] group-hover:border-[#b5e3ec] group-hover:bg-white">
        <Icon name={link.icon} className="h-5 w-5" />
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-semibold leading-snug !text-slate-900">{link.label}</span>
        {link.description ? <span className="mt-0.5 block text-[13px] leading-snug !text-slate-500">{link.description}</span> : null}
      </span>
    </Link>
  );
}

/**
 * Always rendered so the links stay crawlable; `visibility` hides a closed menu
 * and keeps it out of the tab order.
 */
export function HeaderMegaMenuDesktop({
  menu,
  menuId,
  open,
  alignRight = false,
  onNavigate,
}: {
  menu: NavMenu;
  menuId: string;
  open: boolean;
  /** For a menu at the end of the nav: open under its own button instead of the centre of the header. */
  alignRight?: boolean;
  onNavigate: () => void;
}) {
  const columns = menu.groups.length + (menu.feature ? 1 : 0);
  const feature = menu.feature;
  return (
    <motion.div
      id={menuId}
      role="region"
      aria-label={`${menu.label} menu`}
      initial="closed"
      animate={open ? "open" : "closed"}
      variants={{
        closed: { opacity: 0, y: -8, transitionEnd: { visibility: "hidden" } },
        open: { opacity: 1, y: 0, visibility: "visible" },
      }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className={`absolute top-full z-[100] pt-2 ${alignRight ? "right-0" : "left-1/2"}`}
      style={{ x: alignRight ? 0 : "-50%", width: `min(${columns * (feature ? 21 : columns > 1 ? 22 : 19)}rem, calc(100vw - 32px))` }}
    >
      <div className="max-h-[calc(100vh-var(--home-nav-offset)-24px)] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_18px_50px_-12px_rgba(15,23,42,0.22)]">
        <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
          {menu.groups.map((group) => (
            <div key={group.heading}>
              <p className={`px-2.5 pb-2 pt-1 ${headingClass}`}>{group.heading}</p>
              <div className="space-y-1">
                {group.links.map((link) => (
                  <MenuItem key={link.label} link={link} onNavigate={onNavigate} />
                ))}
              </div>
            </div>
          ))}

          {feature ? (
            <div className="flex flex-col rounded-xl border border-slate-200 bg-slate-50 p-5">
              <span className="self-start rounded-md bg-[#d9f3f8] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[#0f6674]">{feature.badge}</span>
              <CameraArt className="mt-4 h-20 w-24 shrink-0" />
              <p className="mt-3 text-lg font-bold leading-snug text-slate-900">{feature.title}</p>
              <p className="mt-2 text-[13px] leading-relaxed text-slate-600">{feature.description}</p>
              <Link href={feature.cta.href} onClick={onNavigate} className="mt-3 self-start text-[13px] font-semibold !text-[#0f7c8c] hover:underline">
                {feature.cta.label} →
              </Link>
              <div className="mt-auto pt-4">
                <p className="border-t border-slate-200 pt-3 text-[13px] text-slate-500">
                  {feature.question}{" "}
                  <Link href={feature.action.href} onClick={onNavigate} className="whitespace-nowrap font-semibold !text-[#0f7c8c] hover:underline">
                    {feature.action.label} →
                  </Link>
                </p>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </motion.div>
  );
}

export function HeaderMegaMenuMobile({ menu, onNavigate }: { menu: NavMenu; onNavigate: () => void }) {
  const feature = menu.feature;
  return (
    <div className="border-t border-slate-100 p-2">
      {menu.groups.map((group) => (
        <div key={group.heading}>
          <p className={`px-2.5 pb-1 pt-2 ${headingClass}`}>{group.heading}</p>
          {group.links.map((link) => (
            <MenuItem key={link.label} link={link} onNavigate={onNavigate} />
          ))}
        </div>
      ))}
      {feature ? <MenuItem link={{ label: feature.title, href: feature.cta.href, icon: feature.icon }} onNavigate={onNavigate} /> : null}
    </div>
  );
}
