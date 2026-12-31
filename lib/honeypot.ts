/** Hidden field bots fill in. People never see it. */
export const HONEYPOT_FIELD = "company_website";

export function honeypotFilled(value: unknown): boolean {
  return typeof value === "string" && value.trim().length > 0;
}
