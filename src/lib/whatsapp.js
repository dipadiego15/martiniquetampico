import { SITE } from '@/data/site';

const DEFAULT_MESSAGE = '¡Hola Martinique! 👋 Vi su página web y me gustaría más información.';

/** Genera un enlace de WhatsApp con mensaje prellenado. */
export function whatsappUrl(message = DEFAULT_MESSAGE) {
  return `https://wa.me/${SITE.phone.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const lookMessage = (lookName) =>
  `¡Hola Martinique! ✨ Me encantó el look "${lookName}" que vi en su página. ¿Tienen disponibilidad y tallas?`;
