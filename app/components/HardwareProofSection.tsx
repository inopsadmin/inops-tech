import Link from "next/link";
import SectionFade from "@/app/components/SectionFade";
import { inopsUi } from "@/app/lib/inopsUi";

const scaleProof = [
  { value: "3,000+", label: "Devices" },
  { value: "75+", label: "Plants" },
  { value: "25+", label: "Enterprises" },
  { value: "1L+", label: "Workers" },
  { value: "2014", label: "Since" },
] as const;

const proofCards = [
  {
    title: "IP65 Make-in-India terminals",
    text: "Dust and humidity resistant biometric terminals, locally manufactured and supported, for factory floors and outdoor gates.",
    href: "/biometric-devices",
    linkLabel: "Biometric devices",
  },
  {
    title: "OptiCam: ~45% Capex savings",
    text: "Attendance from the CCTV cameras you already own, cutting spend on biometric devices and cabling.",
    href: "/cctv-attendance",
    linkLabel: "OptiCam CCTV attendance",
  },
  {
    title: "Pan-India AMC uptime SLA",
    text: "One contract and one SLA, with engineer coverage across India and monthly site-wise uptime reporting.",
    href: "/services/biometric-amc",
    linkLabel: "Biometric AMC",
  },
  {
    title: "Air-gapped internal VM readiness",
    text: "For sites that need it: deployment on an internal virtual machine inside your own network, air-gapped from the public internet.",
    href: "/contact",
    linkLabel: "Discuss your site",
  },
] as const;

export default function HardwareProofSection() {
  return (
    <SectionFade>
      <section aria-labelledby="home-proof-heading" className="border-t border-slate-200/80 bg-slate-50/60 py-10 lg:py-14">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <h2 id="home-proof-heading" className={inopsUi.typeSection}>
            Hardware &amp; Operational Proof
          </h2>

          <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-3 lg:grid-cols-5">
            {scaleProof.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse items-center justify-center bg-white px-4 py-6 text-center last:col-span-2 sm:last:col-span-1">
                <dt className="mt-1 !text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">{stat.label}</dt>
                <dd className="!text-2xl font-heading-bold tabular-nums text-slate-900 sm:!text-3xl">{stat.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {proofCards.map((card) => (
              <article key={card.title} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5">
                <h3 className="text-base font-heading-bold tracking-tight text-slate-900 sm:text-lg">{card.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{card.text}</p>
                <Link href={card.href} className="mt-4 text-sm font-semibold text-[color:var(--inops-blue)] hover:underline">
                  {card.linkLabel} →
                </Link>
              </article>
            ))}
          </div>

          <p className={`mt-6 ${inopsUi.typeBody}`}>
            Manager, CXO and HR dashboards, with OT and invoice controls, are part of{" "}
            <a href="https://www.iddion.com/clms" className="font-semibold text-[color:var(--inops-blue)] underline underline-offset-2">
              Iddion RegX CLMS
            </a>
            .
          </p>
        </div>
      </section>
    </SectionFade>
  );
}
