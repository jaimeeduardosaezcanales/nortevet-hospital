import { SITE } from "../data/sitio.ts";

export const enlaceWhatsapp = (mensaje: string) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(mensaje)}`;
