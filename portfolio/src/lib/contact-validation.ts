/**
 * Rules of the contact form, shared by the form (to guide the person) and by
 * /api/send (which never trusts the browser and validates again).
 */

export type FieldName = "name" | "email" | "message";
export type FieldErrors = Partial<Record<FieldName, string>>;

export const FIELDS: FieldName[] = ["name", "email", "message"];
export const LIMITS: Record<FieldName, number> = {
  name: 80,
  email: 120,
  message: 2000,
};
export const MIN_MESSAGE = 10;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Returns the error message for a field, or undefined when it is valid. */
export function validateField(field: FieldName, raw: string): string | undefined {
  const value = raw.trim();
  if (!value) {
    return {
      name: "Escribí tu nombre.",
      email: "Escribí tu email.",
      message: "Escribí tu mensaje.",
    }[field];
  }
  if (value.length > LIMITS[field]) {
    return `Es demasiado largo (máximo ${LIMITS[field]} caracteres).`;
  }
  if (field === "email" && !EMAIL_PATTERN.test(value)) {
    return "Revisá el email: parece incompleto.";
  }
  if (field === "message" && value.length < MIN_MESSAGE) {
    return `Contame un poco más (mínimo ${MIN_MESSAGE} caracteres).`;
  }
  return undefined;
}

/**
 * Name of the hidden anti-bot field. It is deliberately not a word autofill
 * and password managers recognise (like "website" or "url"), so a real
 * visitor's browser does not fill it and get their message dropped.
 */
export const HONEYPOT_FIELD = "hp_check";
