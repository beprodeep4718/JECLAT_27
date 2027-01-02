export type ContactLink = { href: string; label: string; external: boolean };

/**
 * Turns whatever was typed as a contact (an email, a phone number or a link) into a button.
 * Undefined when it's none of those, so a note like "to be added" never becomes a dead link.
 */
export function contactLink(typed: string | undefined): ContactLink | undefined {
  const text = typed?.trim();
  if (!text) return undefined;
  if (/^[^\s@/]+@[^\s@/]+\.[^\s@/]+$/.test(text)) return { href: `mailto:${text}`, label: "Email us", external: false };
  if (/^\+?[\d\s()-]{8,20}$/.test(text)) return { href: `tel:${text.replace(/[^\d+]/g, "")}`, label: `Call ${text}`, external: false };
  if (/^https?:\/\/[^\s/]+\.[^\s]+$/i.test(text)) return { href: text, label: "Get in touch", external: true };
  return undefined;
}
