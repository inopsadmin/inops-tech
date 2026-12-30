import { ecosystemLinks } from "@/app/lib/navMenus";

/** Slim group-brand bar above the primary nav. Height is part of --home-nav-offset. */
export default function EcosystemStrip() {
  return (
    <div className="flex h-8 shrink-0 items-center overflow-x-auto whitespace-nowrap bg-slate-900 px-6 text-xs text-slate-300 lg:px-12">
      <nav aria-label="Group platforms" className="mx-auto flex w-full max-w-7xl items-center gap-5">
        <span className="font-semibold uppercase tracking-wider text-slate-400">InOps Group</span>
        {ecosystemLinks.map((link) => (
          <a key={link.href} href={link.href} className="font-medium !text-slate-200 hover:!text-white">
            {link.label}
          </a>
        ))}
      </nav>
    </div>
  );
}
