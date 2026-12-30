/**
 * DEV-05: CLMS / CLRA / HRIS posts moving 1-to-1 to iddion.com/blog/<same-slug>.
 *
 * Leave both switches false until the product-page redirects have been stable in Google for
 * 4 to 6 weeks. Turn on the matching switch on iddion.com (lib/blog/index.ts) and deploy it FIRST.
 */
export const BLOG_REDIRECTS_ON = false;
/** The pillar post brings the most product-related visits, so it moves last. */
export const PILLAR_REDIRECT_ON = false;

/**
 * DEV-08: EWA / Salary++ articles moving 1-to-1 to sambal.work/blog/<same-slug>.
 *
 * Leave false until sambal.work/blog is live (DEV-42) with every slug below published.
 */
export const EWA_REDIRECTS_ON = false;

const EWA_SLUGS = [
  "salary-plus-plus-nbfc-partner-model",
  "salary-plus-plus-iso-27001-worker-data-security",
  "attendance-data-credit-access-blue-collar-workers",
  "safe-credit-for-workers-employer-guide",
  "post-diwali-attrition-workers-return",
  "emergency-salary-advance-workers-school-fees-medical",
  "festival-advance-employees-earned-wage-access",
  "earned-wage-access-migrant-workers-remittance",
  "earned-wage-access-warehouse-3pl-workers",
  "earned-wage-access-security-facility-management",
  "earned-wage-access-implementation-checklist",
  "earned-wage-access-fraud-risk-controls",
  "earned-wage-access-cost-to-employer",
  "worker-self-service-app-attendance-payslip-ewa",
  "replace-informal-contractor-advances-ewa",
  "ewa-contract-labour-contractor-payroll",
  "union-budget-gig-workers-india",
  "karnataka-gig-workers-act-platforms-guide",
  "responsible-credit-gig-workers-framework",
  "trust-transparency-earned-wage-access",
  "financial-safety-net-for-workforce",
  "employee-benefits-review-checklist-plant-hr",
  "roi-employee-financial-wellness-program",
  "employee-financial-wellness-hr-retention-metric",
  "flexible-pay-for-blue-collar-workers",
  "why-blue-collar-workers-switch-jobs-benefits",
  "gig-worker-daily-expenses-fuel-recharge-rent",
  "weekly-vs-fortnightly-vs-monthly-payout-workers",
  "15-day-payout-gap-gig-workers",
  "women-gig-workers-india-earned-wage-access",
  "gig-workers-tier-2-tier-3-cities-pay-access",
  "sustainable-gig-jobs-flexibility-security",
  "build-resilient-gig-workforce",
  "signs-of-healthy-gig-workforce",
  "gig-worker-debt-moneylenders-earned-wage-access",
  "reduce-rider-churn-earned-wage-access",
  "earned-wage-access-delivery-partners-india",
  "benefits-of-early-salary-access-workers",
  "advance-salary-for-employees-without-cash-flow",
  "ewa-vs-salary-advance-vs-payday-loan",
  "what-is-earned-wage-access-india",
  "ewa-contract-workers-biometric-attendance-india",
];

const PILLAR_SLUG = "what-is-contract-labour-management-system";

const SLUGS = [
  "clra-compliance-checklist-india-2026",
  "form-v-form-xiii-clra-guide-india",
  "9-day-continuous-attendance-clra-risk-india",
  "camera-attendance-clra-compliance-manufacturing",
  "state-of-contract-labour-compliance-india-2026",
  "factory-gate-entry-rules-contract-workers",
  "contractor-attendance-tracking-software-india",
  "vendor-management-contractors-manufacturing",
  "clms-vs-hrms-difference",
  "10-signs-factory-outgrown-spreadsheet-contractor-management",
  PILLAR_SLUG,
];

export const MOVED_BLOG_SLUGS = [
  ...SLUGS.filter((slug) => BLOG_REDIRECTS_ON && (PILLAR_REDIRECT_ON || slug !== PILLAR_SLUG)),
  ...(EWA_REDIRECTS_ON ? EWA_SLUGS : []),
];

export const movedBlogUrl = (slug: string) =>
  EWA_SLUGS.includes(slug)
    ? `https://www.sambal.work/blog/${slug}`
    : `https://www.iddion.com/blog/${slug}`;
