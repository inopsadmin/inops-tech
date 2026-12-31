/**
 * Server only. Creates a Zoho CRM lead for a website enquiry.
 * Env: ZOHO_CLIENT_ID, ZOHO_CLIENT_SECRET, ZOHO_REFRESH_TOKEN
 *      (optional: ZOHO_ACCOUNTS_DOMAIN, ZOHO_API_DOMAIN; both default to the .in data centre).
 * Source, page and UTM values go into Lead_Source and Description, so no custom CRM fields are needed.
 */

type Lead = {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  message?: string;
  form: string;
  context: Record<string, unknown>;
};

const CONTEXT_KEYS = ["button_text", "button_page", "button_area", "page", "landing_page", "referrer", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
const TIMEOUT_MS = 8000;

let cached: { token: string; expiresAt: number } | null = null;

/** Only known keys, as short strings: request bodies are untrusted. */
export function cleanContext(body: Record<string, unknown>): Record<string, string> {
  const out: Record<string, string> = {};
  for (const key of CONTEXT_KEYS) {
    const value = body[key];
    if (typeof value === "string" && value.trim()) out[key] = value.trim().slice(0, 500);
  }
  return out;
}

function leadSource(context: Record<string, string>) {
  if (context.utm_source) return context.utm_source.slice(0, 100);
  try {
    return new URL(context.referrer).hostname.replace(/^www\./, "");
  } catch {
    return "direct";
  }
}

async function accessToken(): Promise<string | null> {
  const { ZOHO_CLIENT_ID, ZOHO_CLIENT_SECRET, ZOHO_REFRESH_TOKEN, ZOHO_ACCOUNTS_DOMAIN = "https://accounts.zoho.in" } = process.env;
  if (!ZOHO_CLIENT_ID || !ZOHO_CLIENT_SECRET || !ZOHO_REFRESH_TOKEN) return null;
  if (cached && Date.now() < cached.expiresAt) return cached.token;
  const res = await fetch(`${ZOHO_ACCOUNTS_DOMAIN}/oauth/v2/token`, {
    method: "POST",
    body: new URLSearchParams({ grant_type: "refresh_token", client_id: ZOHO_CLIENT_ID, client_secret: ZOHO_CLIENT_SECRET, refresh_token: ZOHO_REFRESH_TOKEN }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  const data = await res.json();
  if (!data.access_token) throw new Error(`Zoho token refresh failed: ${data.error ?? res.status}`);
  cached = { token: data.access_token, expiresAt: Date.now() + ((data.expires_in ?? 3600) - 60) * 1000 };
  return cached.token;
}

/** Never throws: the enquiry email has already been sent, so a CRM problem must not fail the form. */
export async function pushLeadToZoho(lead: Lead): Promise<void> {
  try {
    const token = await accessToken();
    if (!token) {
      console.warn("[zoho] credentials not set; lead not added to CRM");
      return;
    }
    const context = cleanContext(lead.context);
    const details = ["Site: inops.tech", `Form: ${lead.form}`, ...Object.entries(context).map(([k, v]) => `${k}: ${v}`)].join("\n");
    const record = {
      Last_Name: lead.name.slice(0, 80),
      Email: lead.email,
      Phone: lead.phone ?? "",
      Company: lead.company || "Not provided",
      Lead_Source: leadSource(context),
      Description: [lead.message ?? "", details].filter(Boolean).join("\n\n").slice(0, 30000),
    };
    const { ZOHO_API_DOMAIN = "https://www.zohoapis.in" } = process.env;
    const res = await fetch(`${ZOHO_API_DOMAIN}/crm/v3/Leads`, {
      method: "POST",
      headers: { Authorization: `Zoho-oauthtoken ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ data: [record] }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok || data?.data?.[0]?.status === "error") console.error("[zoho] lead rejected", res.status, JSON.stringify(data).slice(0, 300));
  } catch (err) {
    console.error("[zoho]", err instanceof Error ? err.message : err);
  }
}
