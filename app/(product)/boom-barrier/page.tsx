import Link from "next/link";
import { boomBarrierFaqItems, boomBarrierModels } from "@/app/lib/boomBarrier";
import { inopsUi } from "@/app/lib/inopsUi";

const sections = [
  {
    title: "RFID and ANPR vehicle access",
    text: "Open the barrier for authorised vehicles using RFID or automatic number plate recognition. Vehicle entries sit in the same access records as your workforce.",
  },
  {
    title: "Installation",
    text: "InOps installs boom barriers across India. Lane width, boom length and the way vehicles are identified are confirmed for each gate before quoting.",
  },
  {
    title: "Annual maintenance",
    text: "Keep barriers under an InOps AMC along with your biometric terminals, RFID readers and turnstiles, under one contract.",
    href: "/services/biometric-amc",
    linkLabel: "Biometric AMC",
  },
  {
    title: "Pedestrian lanes",
    text: "Pair vehicle barriers with tripod, full-height or flap turnstiles for workers and visitors on foot.",
    href: "/turnstiles-access",
    linkLabel: "Turnstiles and access control",
  },
];

export default function BoomBarrierPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-slate-200 bg-slate-50 px-6 !pb-12 !pt-16 lg:px-12 lg:!pb-16 lg:!pt-20">
        <div className="mx-auto max-w-7xl">
          <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Boom Barriers for Factory &amp; Warehouse Gates
          </h1>
          <p className={`mt-4 max-w-2xl ${inopsUi.typeBody}`}>
            Control vehicle lanes with RFID or ANPR access, supplied, installed and maintained by InOps across India.
          </p>
          <Link href="/contact" className="mt-6 inline-flex rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold !text-white hover:bg-blue-700">
            Book a Site Audit
          </Link>
        </div>
      </section>

      <section className="px-6 !py-10 lg:px-12 lg:!py-14">
        <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2">
          {sections.map((section) => (
            <article key={section.title} className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className={inopsUi.typeCardTitle}>{section.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{section.text}</p>
              {section.href ? (
                <Link href={section.href} className="mt-3 inline-block text-sm font-semibold text-[color:var(--inops-blue)] hover:underline">
                  {section.linkLabel} →
                </Link>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      {boomBarrierModels.length > 0 ? (
        <section aria-labelledby="boom-models-heading" className="px-6 pb-10 lg:px-12">
          <div className="mx-auto max-w-7xl overflow-x-auto">
            <h2 id="boom-models-heading" className={inopsUi.typeSection}>Models and boom lengths</h2>
            <table className="mt-4 w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-300">
                  <th className="py-2 pr-4">Model</th>
                  <th className="py-2 pr-4">Boom length</th>
                  <th className="py-2">Notes</th>
                </tr>
              </thead>
              <tbody>
                {boomBarrierModels.map((row) => (
                  <tr key={row.model} className="border-b border-slate-200">
                    <td className="py-2 pr-4">{row.model}</td>
                    <td className="py-2 pr-4">{row.boomLength}</td>
                    <td className="py-2">{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      <section aria-labelledby="boom-faq-heading" className="border-t border-slate-200 px-6 !py-10 lg:px-12 lg:!py-14">
        <div className="mx-auto max-w-3xl">
          <h2 id="boom-faq-heading" className={inopsUi.typeSection}>Frequently asked questions</h2>
          <div className="mt-6 divide-y divide-slate-200 rounded-2xl border border-slate-200">
            {boomBarrierFaqItems.map((item) => (
              <details key={item.question} className="p-5">
                <summary className="cursor-pointer text-base font-semibold text-slate-900">{item.question}</summary>
                <p className={`mt-3 ${inopsUi.typeBody}`}>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
