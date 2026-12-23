import { config } from "../config";

export const whatsappUrl = (text: string): string =>
  `https://wa.me/${config.whatsAppNumberLink}?text=${encodeURIComponent(text)}`;
