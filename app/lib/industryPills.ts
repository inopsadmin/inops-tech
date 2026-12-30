/** Homepage industry pills. Set `live: true` only once the destination page returns 200. */
const IDDION = "https://www.iddion.com/industries";

export const industryPills = [
  { label: "Manufacturing", href: `${IDDION}/manufacturing-automotive`, live: true },
  { label: "Electronics", href: `${IDDION}/electronics`, live: true },
  { label: "Pharma", href: `${IDDION}/pharma`, live: true },
  { label: "Steel & Cement", href: `${IDDION}/steel-cement-mining`, live: true },
  { label: "Mining", href: `${IDDION}/steel-cement-mining`, live: true },
  { label: "Ports", href: `${IDDION}/ports-logistics-warehousing`, live: true },
  { label: "Warehouses & 3PL", href: `${IDDION}/ports-logistics-warehousing`, live: true },
  { label: "Infrastructure", href: `${IDDION}/infrastructure-energy-epc`, live: true },
  { label: "Retail", href: "https://www.sambal.work/industries/retail-facility-management", live: true },
];

export const liveIndustryPills = industryPills.filter((pill) => pill.live);
