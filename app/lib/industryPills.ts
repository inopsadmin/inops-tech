/** Homepage industry pills. Set `live: true` only once the destination page returns 200. */
const IDDION = "https://www.iddion.com/industries";

export const industryPills = [
  { label: "Manufacturing", href: `${IDDION}/manufacturing`, live: false },
  { label: "Electronics", href: `${IDDION}/electronics`, live: false },
  { label: "Pharma", href: `${IDDION}/pharma`, live: false },
  { label: "Steel & Cement", href: `${IDDION}/steel-cement`, live: false },
  { label: "Mining", href: `${IDDION}/mining`, live: false },
  { label: "Ports", href: `${IDDION}/ports`, live: false },
  { label: "Warehouses & 3PL", href: `${IDDION}/warehouses-3pl`, live: false },
  { label: "Infrastructure", href: `${IDDION}/infrastructure`, live: false },
  { label: "Retail", href: "https://www.sambal.work/industries/retail-facility-management", live: false },
];

export const liveIndustryPills = industryPills.filter((pill) => pill.live);
