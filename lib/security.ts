/**
 * Security utilities: input sanitisation and basic request validation.
 */

/**
 * Strip HTML tags and trim whitespace from a string to prevent XSS when
 * user-supplied text is later rendered as HTML.
 */
export function sanitizeString(value: unknown): string {
  if (typeof value !== "string") return "";
  // First, strip entire dangerous-tag blocks including their content.
  // The negative lookbehind (?<!<) ensures we don't match tags embedded in
  // double-bracket sequences like <<script>>, which are handled in the next step.
  let result = value.replace(
    /(?<!<)<(script|style|iframe|noscript|object|embed)\b[^>]*>[\s\S]*?<\/\1>/gi,
    ""
  );
  // Then repeatedly strip remaining tags (including malformed double-bracket tags like <<script>>)
  // until no tag-like patterns remain
  let previous: string;
  do {
    previous = result;
    result = result.replace(/<+[^>]*>+/g, "");
  } while (result !== previous);
  return result.trim();
}

/**
 * Sanitise all string values in a plain object one level deep.
 * Non-string values are returned as-is.
 */
export function sanitizeObject<T extends Record<string, unknown>>(obj: T): T {
  const result = {} as T;
  for (const key of Object.keys(obj) as (keyof T)[]) {
    const value = obj[key];
    result[key] = (typeof value === "string" ? sanitizeString(value) : value) as T[keyof T];
  }
  return result;
}

/**
 * Validate that a value is a positive finite number.
 */
export function isPositiveNumber(value: unknown): boolean {
  const num = Number(value);
  return isFinite(num) && num > 0;
}

/**
 * Validate that a value is a valid latitude (-90 to 90).
 */
export function isValidLatitude(value: unknown): boolean {
  const num = Number(value);
  return isFinite(num) && num >= -90 && num <= 90;
}

/**
 * Validate that a value is a valid longitude (-180 to 180).
 */
export function isValidLongitude(value: unknown): boolean {
  const num = Number(value);
  return isFinite(num) && num >= -180 && num <= 180;
}

/**
 * Validate an email address format.
 */
export function isValidEmail(value: unknown): boolean {
  if (typeof value !== "string") return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

/**
 * Validate a URL string is http or https.
 */
export function isValidUrl(value: unknown): boolean {
  if (typeof value !== "string") return false;
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Default CORS origins.
 * Override via ALLOWED_ORIGINS environment variable (comma-separated).
 */
export function getAllowedOrigins(): string[] {
  const envOrigins = process.env.ALLOWED_ORIGINS;
  if (envOrigins) {
    return envOrigins.split(",").map((o) => o.trim());
  }
  return process.env.NODE_ENV === "production"
    ? ["https://trueacre.in", "https://www.trueacre.in"]
    : ["http://localhost:3000"];
}
