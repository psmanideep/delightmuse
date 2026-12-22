const WHATSAPP_NUMBER = '918520801463';

export const whatsappUrl = (text: string): string =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
