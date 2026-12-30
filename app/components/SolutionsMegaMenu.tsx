"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { solutionsMegaRows, type SolutionsMegaCell } from "./solutionsMenuData";
import { inopsUi } from "@/app/lib/inopsUi";

const dropdownTransition = { type: "spring" as const, stiffness: 300, damping: 28 };

function MegaCell({ cell, onNavigate }: { cell: SolutionsMegaCell; onNavigate?: () => void }) {
  if (cell.type === "empty") {
    return <div className="hidden min-h-[140px] bg-white md:block" aria-hidden />;
  }

  const accent = Boolean(cell.accent);
  const isEwa = cell.title === "EWA (Earned Wage Access)";
  return (
    <Link
      href={cell.href}
      onClick={() => onNavigate?.()}
      className={`group block p-4 transition-colors duration-200 focus-visible:outline focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1D2B83] ${
        accent ? "bg-[#eef6ff] hover:bg-[#e4efff]" : "bg-white hover:bg-slate-50"
      } ${isEwa ? "relative before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-slate-400/80 before:content-['']" : ""}`}
    >
      <div
        className={`transition-colors duration-200 group-hover:text-[color:var(--inops-blue)] ${inopsUi.typeCardTitle}`}
      >
        {cell.title}
      </div>
      <div className={`mt-1 font-semibold transition-colors duration-200 group-hover:text-[color:var(--inops-blue)] ${inopsUi.typeSmall}`}>
        {cell.subtitle}
      </div>
      {cell.description ? (
        <p className={`mt-2 transition-colors duration-200 group-hover:text-blue-700/90 ${inopsUi.typeSmall}`}>
          {cell.description}
        </p>
      ) : null}
    </Link>
  );
}

export function SolutionsMegaMenuDesktop({
  menuId,
  onNavigate,
}: {
  menuId: string;
  onNavigate?: () => void;
}) {
  return (
    <motion.div
      id={menuId}
      role="region"
      aria-label="Products menu"
      initial={{ opacity: 0, y: -8, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.98 }}
      transition={dropdownTransition}
      className="fixed z-[100]"
      style={{
        top: "var(--home-nav-offset)",
        left: "50%",
        x: "-50%",
        width: "min(92vw, 80rem)",
        paddingTop: "8px",
      }}
    >
      <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-slate-200/80 shadow-lg shadow-slate-900/[0.08] ring-1 ring-slate-950/[0.04]">
        <div className="flex flex-col gap-px">
          {solutionsMegaRows.map((row, rowIndex) => {
            const first = row[0]?.type === "tile" ? row[0] : null;
            const isEnterpriseRow = first?.title === "Enterprise Solution";
            return (
            <div
              key={rowIndex}
              className={`grid grid-cols-1 gap-px md:grid-cols-4 ${
                first && (first.title === "Enterprise Solution" || first.title === "EWA (Earned Wage Access)")
                  ? "bg-white"
                  : "bg-slate-200/80"
              } ${
                first?.title === "EWA (Earned Wage Access)" ? "-mt-px" : ""
              } ${isEnterpriseRow ? "border-b border-slate-200" : ""}`}
            >
              {row.map((cell, colIndex) => (
                <MegaCell key={`${rowIndex}-${colIndex}`} cell={cell} onNavigate={onNavigate} />
              ))}
            </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

export function SolutionsMegaMenuMobile({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="min-w-0 space-y-2 border-t border-gray-100 px-1 pb-3 pt-2">
      {solutionsMegaRows.map((row, rowIndex) => (
        <div
          key={rowIndex}
          className={`min-w-0 overflow-hidden rounded-xl border border-gray-200 bg-white ${
            row[0]?.type === "tile" && row[0].title === "Enterprise Solution" ? "border-b-2 border-b-slate-500" : ""
          }`}
        >
          <div className="divide-y divide-gray-100">
            {row
              .filter((c): c is Extract<SolutionsMegaCell, { type: "tile" }> => c.type === "tile")
              .map((cell) => (
                <Link
                  key={cell.title + cell.href}
                  href={cell.href}
                  className={`group block min-w-0 p-4 transition-colors hover:bg-[#eef6ff]/60 ${cell.accent ? "bg-[#eef6ff]/40" : ""}`}
                  onClick={() => onNavigate()}
                >
                  <div
                    className={`break-words transition-colors duration-200 group-hover:text-[color:var(--inops-blue)] ${inopsUi.typeCardTitle}`}
                  >
                    {cell.title}
                  </div>
                  <p
                    className={`mt-2 transition-colors duration-200 group-hover:text-blue-700/90 ${inopsUi.typeSmall}`}
                  >
                    {cell.description}
                  </p>
                </Link>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}
