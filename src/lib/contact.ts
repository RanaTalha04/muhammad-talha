/** Contact form rules, kept apart from the component so they can be tested. */
export type Fields = { name: string; email: string; message: string };
export type Errors = Partial<Record<keyof Fields, string>>;
export type Status = "idle" | "sending" | "success" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validate = (f: Fields): Errors => {
  const errors: Errors = {};
  if (!f.name.trim()) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(f.email.trim())) errors.email = "Please enter a valid email address.";
  if (f.message.trim().length < 10) errors.message = "Please write at least a short message (10+ characters).";
  return errors;
};

/**
 * Hidden "website" field that people never see or fill. Bots that fill every
 * input trip it; the form then shows success without sending anything.
 */
export const HONEYPOT = "website";
export const isBot = (honeypot: string) => honeypot.trim().length > 0;
