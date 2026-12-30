/**
 * Products mega-menu: 4 columns per row. Accent = first column (light blue).
 */

export type SolutionsMegaCell =
  | { type: "empty" }
  | {
      type: "tile";
      title: string;
      subtitle? : string;
      description?: string;
      href: string;
      accent?: boolean;
    };

export const solutionsMegaRows: SolutionsMegaCell[][] = [
  [
    {
      type: "tile",
      accent: true,
      title: "Face Readers",
      description: "Face recognition attendance system and biometric attendance machines for factory gates.",
      href: "/face-recognition-attendance",
    },
    {
      type: "tile",
      title: "Turnstiles & Access Control",
      description: "Tripod, full-height and flap barriers.",
      href: "/turnstiles-access",
    },
    {
      type: "tile",
      title: "Boom Barriers",
      href: "/boom-barrier",
    },
    {
      type: "tile",
      title: "Biometric Devices",
      href: "/biometric-devices",
    },
  ],
  [
    {
      type: "tile",
      accent: true,
      title: "OptiCam CCTV",
      description: "Attendance from the CCTV cameras you already own.",
      href: "/cctv-attendance",
    },
    {
      type: "tile",
      title: "Visitor Management",
      href: "/visitor-management",
    },
    {
      type: "tile",
      title: "Self-Service Kiosks",
      href: "/self-service-kiosk",
    },
    {
      type: "tile",
      title: "Accessories",
      href: "/accessories",
    },
  ],
  [
    {
      type: "tile",
      accent: true,
      title: "Canteen & Visitor",
      description: "Canteen operations and visitor flow across your premises.",
      href: "/canteen-and-visitor",
    },
    { type: "empty" },
    { type: "empty" },
    { type: "empty" },
  ],
];
