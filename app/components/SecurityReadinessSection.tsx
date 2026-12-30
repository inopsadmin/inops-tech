import Link from "next/link";
import SectionFade from "@/app/components/SectionFade";
import { inopsUi } from "@/app/lib/inopsUi";

const controls = [
  {
    title: "Encrypted gate biometrics",
    text: "Biometric data is encrypted at rest (AES-256) and in transit (TLS 1.3), with access-controlled templates.",
  },
  {
    title: "India data residency",
    text: "Workforce data is stored on Indian servers, with no cross-border transfer by default.",
  },
  {
    title: "ISO 27001 and VAPT controls",
    text: "ISO/IEC 27001 certified information security, with vulnerability assessment and penetration testing.",
  },
  {
    title: "Air-gapped network deployment",
    text: "Deployment on your own internal network, for sensitive plants where no data may leave it.",
  },
] as const;

export default function SecurityReadinessSection() {
  return (
    <SectionFade>
      <section aria-labelledby="home-security-heading" className="border-t border-slate-200/80 bg-white py-10 lg:py-14">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="max-w-3xl">
            <p className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue-700">
              DPDP deadline: 13 May 2027
            </p>
            <h2 id="home-security-heading" className={`mt-4 ${inopsUi.typeSection}`}>
              2027 DPDP &amp; Air-Gapped Readiness
            </h2>
            <p className={`mt-3 ${inopsUi.typeBody}`}>
              Security controls for plant leadership to review before the Digital Personal Data Protection deadline.
            </p>
          </div>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {controls.map((control) => (
              <li key={control.title} className="rounded-2xl border border-slate-200 border-t-4 border-t-blue-700 bg-slate-50/70 p-5">
                <h3 className={inopsUi.typeCardTitle}>{control.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{control.text}</p>
              </li>
            ))}
          </ul>

          <Link href="/contact" className="mt-6 inline-block text-sm font-semibold text-[color:var(--inops-blue)] hover:underline">
            Request a security review →
          </Link>
        </div>
      </section>
    </SectionFade>
  );
}
