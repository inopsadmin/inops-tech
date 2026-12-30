/**
 * DEV-10: split background verification between Iddion (gate BGV) and Sambal (standalone BGV).
 *
 * Leave false until DEV-41 is done: sambal.work/background-verification currently redirects back
 * to inops.tech, so turning this on before that redirect is removed creates a loop.
 */
export const BGV_ON_SAMBAL = false;

export const SAMBAL_BGV_URL = "https://www.sambal.work/background-verification";
/** Where every standalone BGV link on inops.tech points. */
export const BGV_URL = BGV_ON_SAMBAL ? SAMBAL_BGV_URL : "/services/background-verification";
/** Gate-enforced BGV is a software module on iddion.com. */
export const GATE_BGV_URL = "https://www.iddion.com/clms/iddion-regx-modules/background-verification";
