"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { type SolutionsMegaCell } from "./solutionsMenuData";
import { inopsUi } from "@/app/lib/inopsUi";

const dropdownTransition = { type: "spring" as const, stiffness: 300, damping: 28 };

function MegaCell({ cell, onNavigate }: { cell: SolutionsMegaCell; onNavigate?: () => void }) {
  if (cell.type === "empty") {
    return <div className="hidden min-h-[140px] bg-white md:block" aria-hidden />;
  }

  const accent = Boolean(cell.accent);
  return (
    <Link
      href={cell.href}
      onClick={() => onNavigate?.()}
      className={`group block p-4 transition-colors duration-200 focus-visible:outline focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1D2B83] ${
        accent ? "bg-[#eef6ff] hover:bg-[#e4efff]" : "bg-white hover:bg-slate-50"
      }`}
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
  label,
  rows,
  onNavigate,
}: {
  menuId: string;
  label: string;
  rows: SolutionsMegaCell[][];
  onNavigate?: () => void;
}) {
  return (
    <motion.div
      id={menuId}
      role="region"
      aria-label={`${label} menu`}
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
      <div className="max-h-[calc(100vh-var(--home-nav-offset)-24px)] overflow-y-auto rounded-3xl border border-slate-200/90 bg-slate-200/80 shadow-lg shadow-slate-900/[0.08] ring-1 ring-slate-950/[0.04]">
        <div className="flex flex-col gap-px">
          {rows.map((row, rowIndex) => (
            <div key={rowIndex} className="grid grid-cols-1 gap-px md:grid-cols-4">
              {row.map((cell, colIndex) => (
                <MegaCell key={`${rowIndex}-${colIndex}`} cell={cell} onNavigate={onNavigate} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function SolutionsMegaMenuMobile({ rows, onNavigate }: { rows: SolutionsMegaCell[][]; onNavigate: () => void }) {
  return (
    <div className="min-w-0 space-y-2 border-t border-gray-100 px-1 pb-3 pt-2">
      {rows.map((row, rowIndex) => (
        <div
          key={rowIndex}
          className="min-w-0 overflow-hidden rounded-xl border border-gray-200 bg-white"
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
                  {cell.subtitle ? <div className={`mt-1 font-semibold ${inopsUi.typeSmall}`}>{cell.subtitle}</div> : null}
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
