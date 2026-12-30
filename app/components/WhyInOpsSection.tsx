import Link from "next/link";
import { inopsUi } from "@/app/lib/inopsUi";

/* Card copy limit: 15 words per card, title included. */
const platforms = [
  {
    title: "Iddion RegX CLMS",
    text: "Contract labour onboarding, gate compliance, attendance and payroll.",
    href: "https://www.iddion.com/clms",
  },
  {
    title: "Iddion HRIS",
    text: "Employee records, attendance, leave and payroll for permanent staff.",
    href: "https://www.iddion.com/hris",
  },
  {
    title: "Sambal Salary++ & Background Verification",
    text: "Earned wage access and background checks for frontline workers.",
    href: "https://www.sambal.work",
  },
] as const;

const products = [
  {
    title: "Face Recognition Terminals",
    text: "Contactless attendance that stops buddy punching at factory gates.",
    href: "/face-recognition-attendance",
    icon: "M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M9 10h.01M15 10h.01M9 15c1.7 1.3 4.3 1.3 6 0",
  },
  {
    title: "Turnstiles, Boom Barriers & Access Control",
    text: "Tripod, full-height and flap barriers.",
    href: "/turnstiles-access",
    extra: { label: "Boom barriers →", href: "/boom-barrier" },
    icon: "M5 21V4M19 21V4M5 12h14M12 12l-4 6M12 12l4 6",
  },
  {
    title: "OptiCam CCTV Attendance",
    text: "Attendance from the CCTV cameras you already own.",
    href: "/cctv-attendance",
    icon: "M3 7l13-3 2 6-13 3zM9 13v4H4M4 14v6M18 8l3-.7",
  },
  {
    title: "Canteen & Visitor Kiosks",
    text: "Meal counting and visitor passes at self-service kiosks.",
    href: "/canteen-and-visitor",
    icon: "M6 3h12v13H6zM9 21h6M12 16v5M9 8h6M9 11h4",
  },
  {
    title: "Vehicle/Parking & Site Ops",
    text: "Vehicle, parking and site operations across your locations.",
    href: "/enterprise-solution",
    icon: "M5 16h14v-4l-2-5H7l-2 5zM5 12h14M7 16v3M17 16v3",
  },
  {
    title: "Pan-India Biometric AMC",
    text: "One contract and SLA for devices across every site.",
    href: "/services/biometric-amc",
    icon: "M14.5 6.5a4 4 0 0 0-5 5L3 18l3 3 6.5-6.5a4 4 0 0 0 5-5L15 12l-3-3z",
  },
] as const;

const cardClass =
  "group block h-full rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_14px_34px_-28px_rgba(15,23,42,0.4)] transition hover:border-blue-300";

export default function WhyInOpsSection() {
  return (
    <section id="about" className="relative bg-slate-50/60 py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="text-center">
          <p className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-xs font-label uppercase tracking-wider text-blue-700">
            What we do
          </p>
          <h2 className={`mt-4 ${inopsUi.typeSection}`}>One Group, Three Platforms</h2>
        </div>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {platforms.map((card) => (
            <li key={card.href}>
              <a href={card.href} className={cardClass}>
                <h3 className={`${inopsUi.typeCardTitle} group-hover:text-[color:var(--inops-blue)]`}>{card.title} →</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{card.text}</p>
              </a>
            </li>
          ))}
        </ul>

        <h2 className={`mt-14 text-center ${inopsUi.typeSection}`}>Biometric &amp; Access Control Products</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((card) => (
            <li key={card.href} className="relative">
              <Link href={card.href} className={cardClass}>
                <svg className="h-7 w-7 text-[color:var(--inops-blue)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d={card.icon} />
                </svg>
                <h3 className={`mt-3 ${inopsUi.typeCardTitle} group-hover:text-[color:var(--inops-blue)]`}>{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{card.text}</p>
              </Link>
              {"extra" in card ? (
                <Link href={card.extra.href} className="absolute right-5 top-5 text-sm font-semibold text-[color:var(--inops-blue)] hover:underline">
                  {card.extra.label}
                </Link>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
