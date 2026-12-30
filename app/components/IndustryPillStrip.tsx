import { liveIndustryPills } from "@/app/lib/industryPills";
import { inopsUi } from "@/app/lib/inopsUi";

export default function IndustryPillStrip() {
  return (
    <section aria-labelledby="home-industries-heading" className="bg-white py-6 lg:py-8">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <h2 id="home-industries-heading" className={`text-center ${inopsUi.typeSection}`}>Industries We Serve</h2>
        <ul className="mt-5 flex gap-3 overflow-x-auto pb-2 lg:justify-center">
          {liveIndustryPills.map((pill) => (
            <li key={pill.label} className="shrink-0">
              <a href={pill.href} className="inline-block rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-700">
                {pill.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
