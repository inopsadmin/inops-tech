import { navMenus, type NavMenu } from "@/app/lib/navMenus";

/** Header mega-menus: 4 tiles per row, first tile of each row accented (light blue). */
export type SolutionsMegaCell =
  | { type: "empty" }
  | { type: "tile"; title: string; subtitle?: string; description?: string; href: string; accent?: boolean };

/** Keyed by the label in app/lib/navMenus.ts. Tiles without approved copy show the title only. */
const DESCRIPTIONS: Record<string, string> = {
  "Face Readers": "Face recognition attendance system and biometric attendance machines for factory gates.",
  "Turnstiles & Access Control": "Tripod, full-height and flap barriers.",
  "OptiCam CCTV": "Attendance from the CCTV cameras you already own.",
  "Canteen & Visitor": "Canteen operations and visitor flow across your premises.",
  "Enterprise Solution": "Enterprise-wide visibility for assets and operations.",
  "Identity & Face Solution": "Mobile and hardware identity for attendance, access, and verification.",
  "Warehouse Management": "Advanced inventory control with barcode scanning and real-time visibility.",
  "Delivery Management": "Optimize deliveries with route planning, and real-time shipment visibility.",
  "Order Management": "Automate order processing and returns with complete end-to-end visibility.",
  "Iddion RegX CLMS": "Contract labour onboarding, gate compliance, attendance and payroll.",
  "Iddion HRIS": "Employee records, attendance, leave and payroll for permanent staff.",
  "Sambal": "Earned wage access and background checks for frontline workers.",
};

const COLUMNS = 4;

function toRows(menu: NavMenu): SolutionsMegaCell[][] {
  return menu.groups.flatMap((group) => {
    const rows: SolutionsMegaCell[][] = [];
    for (let i = 0; i < group.links.length; i += COLUMNS) {
      const row: SolutionsMegaCell[] = group.links.slice(i, i + COLUMNS).map((link, column) => ({
        type: "tile",
        title: link.label,
        subtitle: column === 0 && i === 0 ? group.heading : undefined,
        description: DESCRIPTIONS[link.label],
        href: link.href,
        accent: column === 0,
      }));
      while (row.length < COLUMNS) row.push({ type: "empty" });
      rows.push(row);
    }
    return rows;
  });
}

export const headerMenus = navMenus.map((menu) => ({ label: menu.label, rows: toRows(menu) }));
