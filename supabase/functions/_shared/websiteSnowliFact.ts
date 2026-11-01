export const WEBSITE_SNOWLI_FACT_MAX = 120;

/** Omission is not clearing: older publication clients must preserve stored text. */
export function snowliFactPatch(input: Record<string, unknown>):
  | { patch: { website_snowli_fact?: string | null }; error?: never }
  | { error: "invalid_website_snowli_fact"; patch?: never } {
  if (!Object.prototype.hasOwnProperty.call(input, "website_snowli_fact")) return { patch: {} };
  const raw = input.website_snowli_fact;
  if (raw !== null && typeof raw !== "string") return { error: "invalid_website_snowli_fact" };
  const text = typeof raw === "string" ? raw.trim() : "";
  if (text.length > WEBSITE_SNOWLI_FACT_MAX) return { error: "invalid_website_snowli_fact" };
  return { patch: { website_snowli_fact: text || null } };
}

/** Explicit public allowlist property; never substitute other instructor fields. */
export function publicSnowliFact(raw: unknown): { snowli_fact?: string } {
  if (typeof raw !== "string") return {};
  const text = raw.trim();
  return text && text.length <= WEBSITE_SNOWLI_FACT_MAX ? { snowli_fact: text } : {};
}