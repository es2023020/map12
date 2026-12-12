// Single place to change the outreach number used by the site's WhatsApp links.
export const WHATSAPP_NUMBER = "201299930937";

/** Build a wa.me deep link. Pass a message to prefill the chat. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Default opener for a developer or broker browsing a project page. */
export function projectWhatsappLink(projectName?: string): string {
  return whatsappLink(
    projectName
      ? `Hello, I am looking at ${projectName} on Property Atlas and would like to talk about it.`
      : "Hello, I found Property Atlas and would like to talk.",
  );
}

/** Click-to-call link for the same number, so no file hard-codes a phone number. */
export function telLink(): string {
  return `tel:+${WHATSAPP_NUMBER}`;
}

/** Human-readable local form of the same number, for display. */
export const PHONE_DISPLAY = "01299930937";

export const CONTACT_EMAIL = "elsayedshoeip70@gmail.com";
export const CONTACT_LOCATION = "Cairo, Egypt";
