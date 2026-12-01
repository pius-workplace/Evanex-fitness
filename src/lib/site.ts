import { site, telUrl, whatsappUrl } from "../data/site";

/** Shared WhatsApp link builder for TS/TSX components. */
export function buildWhatsAppUrl(message?: string): string {
  return whatsappUrl(message);
}

export { site, telUrl, whatsappUrl };
