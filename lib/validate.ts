import { services } from "./content";
import { isDisposableEmail } from "./disposable-domains";

export const FIELD_MAX = { name: 60, email: 120, phone: 20, message: 1000 };
export const SERVICE_OPTIONS = [...services.map((s) => s.title), "Other"];

export type ContactValues = { name: string; phone: string; email: string; service: string; message: string };
export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

const EMAIL = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[a-z]{2,}$/i;
const NAME = /^[\p{L}\p{M}][\p{L}\p{M} '’.-]*$/u;
const LINKS = /\b(?:https?:\/\/|www\.)\S+/gi;

/** Same rules in the browser and on the server. Phone, email and message are needed, so replies can reach the person. The name is optional. */
export function validate(v: ContactValues): ContactErrors {
  const e: ContactErrors = {};
  const name = v.name.trim(), phone = v.phone.trim(), email = v.email.trim(), message = v.message.trim();
  if (name && (name.length > FIELD_MAX.name || !NAME.test(name) || /https?|www/i.test(name))) e.name = "Please use letters only for your name";
  if (!phone) e.phone = "Please enter your phone number";
  else if (!/^[\d+ ]+$/.test(phone)) e.phone = "Please use only numbers, spaces and +";
  else if (phone.length > FIELD_MAX.phone || phone.replace(/\D/g, "").length < 7) e.phone = "Please enter a valid phone number";
  if (!email) e.email = "Please enter your email so we can reply";
  else if (email.length > FIELD_MAX.email || !EMAIL.test(email)) e.email = "Please enter a valid email, like name@gmail.com";
  else if (isDisposableEmail(email)) e.email = "Please use an email address you check, not a temporary one";
  if (!SERVICE_OPTIONS.includes(v.service)) e.service = "Please choose the service you need";
  if (!message) e.message = "Please write a short message";
  else if (message.length < 10) e.message = "Message needs at least 10 characters";
  else if (message.length > FIELD_MAX.message) e.message = `Message can be at most ${FIELD_MAX.message} characters`;
  else if ((message.match(LINKS)?.length ?? 0) > 2) e.message = "Please include no more than 2 links";
  return e;
}
