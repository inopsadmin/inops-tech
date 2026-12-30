import dynamic from "next/dynamic";
import Link from "next/link";
import "./home-visual.css";

const FlyInText = dynamic(() => import("./components/FlyInText").then((m) => ({ default: m.FlyInText })));
import SectionFade from "./components/SectionFade";
import WhyInOpsSection from "./components/WhyInOpsSection";

const HardwareProofSection = dynamic(() => import("./components/HardwareProofSection"));
const SecurityReadinessSection = dynamic(() => import("./components/SecurityReadinessSection"));
const FeaturesSlider = dynamic(() => import("./components/FeaturesSlider"));
const IndustriesSlider = dynamic(() => import("./components/IndustriesSlider"));
import IndustryPillStrip from "./components/IndustryPillStrip";
import { liveIndustryPills } from "@/app/lib/industryPills";
const CollaborateCtaBand = dynamic(() => import("./components/CollaborateCtaBand"));
import ClientLogoMarquee from "@/app/components/ClientLogoMarquee";
import { TRUSTED_BY_HEADLINE } from "@/app/lib/trustedClients";
import { inopsUi } from "@/app/lib/inopsUi";
import { homeFaqItems } from "@/app/lib/homeFaqItems";
import HeroSection from "./components/HeroSection";

export default function Home() {
  return (
    <div className="home-page home-section-gap relative min-h-screen bg-white text-gray-900 perspective-page">
      {/* ── Hero ── */}
      <HeroSection />

      <section
        aria-labelledby="hero-trusted-clients-heading"
        className="relative border-b border-gray-100 bg-white pt-4 pb-1.5 sm:pt-5 sm:pb-2 lg:pt-6 lg:pb-2.5"
      >
        <div className="pointer-events-none absolute inset-0 bg-dot-grid-subtle opacity-40" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 lg:px-12">
          <div className="mx-auto max-w-3xl text-center">
            <FlyInText
              as="h2"
              id="hero-trusted-clients-heading"
              direction="up"
              className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl"
            >
              {TRUSTED_BY_HEADLINE}
            </FlyInText>
            <div className="mx-auto mt-5 h-1 w-12 rounded-full bg-blue-500/80" aria-hidden />
          </div>
          <ClientLogoMarquee />
          <div className="mt-4 pb-3 text-center">
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition hover:text-[color:var(--inops-blue)]"
            >
              Customer stories
              <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14m0 0l-6-6m6 6l-6 6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Why InOps */}
      <WhyInOpsSection />

      {/* Product story: capabilities → connected stack → who it serves → outcomes → deep dive */}
      <SectionFade className="border-t border-gray-100">
        <FeaturesSlider />
      </SectionFade>

      <SectionFade className="border-t border-gray-100">
        {liveIndustryPills.length > 0 ? <IndustryPillStrip /> : <IndustriesSlider />}
      </SectionFade>

      <HardwareProofSection />

      <SecurityReadinessSection />

      <SectionFade className="relative bg-white pb-6 pt-8 lg:pb-8 lg:pt-10">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <CollaborateCtaBand />
        </div>
      </SectionFade>

      <SectionFade className="border-t border-slate-100 bg-white">
        <section aria-labelledby="home-faq-heading" className="py-10 lg:py-14">
          <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12 lg:px-12">
            <div>
              <FlyInText as="h2" id="home-faq-heading" direction="up" delay={0.05} className={`mt-3 ${inopsUi.typeSection}`}>
                Frequently asked questions
              </FlyInText>
              <FlyInText as="p" direction="up" delay={0.1} className={`mt-3 ${inopsUi.typeBody}`}>
                Quick answers about InOps for workforce, compliance, and operations teams.
              </FlyInText>
            </div>

            <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-slate-50/70 shadow-[0_18px_50px_-42px_rgba(15,23,42,0.28)]">
              {homeFaqItems.map((item) => (
                <details key={item.question} className="group p-5 open:bg-white sm:p-6">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-left text-base font-semibold text-slate-950 marker:hidden">
                    <span>{item.question}</span>
                    <span
                      className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition group-open:rotate-45 group-open:text-blue-700"
                      aria-hidden
                    >
                      +
                    </span>
                  </summary>
                  <p className={`mt-3 pr-10 ${inopsUi.typeBody}`}>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </SectionFade>
    </div>
  );
}
