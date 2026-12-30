/**
 * DEV-46 and DEV-47: pages moving to iddion.com.
 * Set a page to `true` only once its destination returns 200. That one change adds the 301,
 * repoints internal links and drops the old URL from this sitemap.
 */
const IDDION = "https://www.iddion.com";

export const movedPages: Record<string, { to: string; live: boolean }> = {
  // DEV-46: deploy both pages on iddion.com first, then switch these on the same day.
  "/glossary": { to: `${IDDION}/resources/glossary`, live: false },
  "/research-insights": { to: `${IDDION}/resources/research-insights`, live: false },
  // DEV-47: waits for DEV-33, DEV-35, DEV-48 and DEV-49.
  "/industry/manufacturing": { to: `${IDDION}/industries/manufacturing-automotive`, live: false },
  "/industry/automotive": { to: `${IDDION}/industries/manufacturing-automotive`, live: false },
  "/industry/logistics": { to: `${IDDION}/industries/ports-logistics-warehousing`, live: false },
  "/industry/electronics": { to: `${IDDION}/industries/electronics`, live: false },
  "/industry/pharma": { to: `${IDDION}/industries/pharma`, live: false },
};

export const isMoved = (path: string) => movedPages[path]?.live === true;

/** Use for every internal link to one of these pages. */
export const pageUrl = (path: string) => (isMoved(path) ? movedPages[path].to : path);
