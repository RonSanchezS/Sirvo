// Enlaces y variables públicas. Todo se resuelve en build (página estática).

// Número de Sirvo (Bolivia, +591); la variable de entorno puede reemplazarlo.
const WHATSAPP = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "59163373904").replace(/\D/g, "");
const DEMO = process.env.NEXT_PUBLIC_DEMO_URL || "";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3102");

const warned = globalThis as { __sirvoWarned?: boolean };
if (!warned.__sirvoWarned) {
  warned.__sirvoWarned = true;
  if (!WHATSAPP) console.warn("[sirvo] Falta NEXT_PUBLIC_WHATSAPP_NUMBER: los botones de WhatsApp quedan con el placeholder.");
  if (!DEMO) console.warn("[sirvo] Falta NEXT_PUBLIC_DEMO_URL: el botón de la demo queda con el placeholder.");
}

export const WHATSAPP_PLACEHOLDER = "[WHATSAPP POR CONFIRMAR]";
export const DEMO_PLACEHOLDER = "[DEMO POR CONFIRMAR]";
export const EMAIL = "Sirvo.bo@gmail.com";
export const INSTAGRAM_URL = "https://www.instagram.com/sirvo.bo/";
export const hasWhatsapp = Boolean(WHATSAPP);
export const hasDemo = Boolean(DEMO);

export type CtaLocation = "hero" | "header" | "precios" | "final" | "barra-movil" | "footer" | "equipos";

/** Enlace de WhatsApp con mensaje prellenado. Solo lleva el `ref` de ubicación, nunca datos personales. */
export function whatsappHref(location: CtaLocation): string {
  if (!WHATSAPP) return "#contacto";
  const text = `Hola, quiero una demo de Sirvo para mi restaurante (ref: web-${location})`;
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
}

export function demoHref(): string {
  return DEMO || "#como-funciona";
}

export function whatsappDisplay(): string {
  // +591 63373904: código de país separado del número local
  return WHATSAPP ? `+${WHATSAPP.slice(0, 3)} ${WHATSAPP.slice(3)}` : WHATSAPP_PLACEHOLDER;
}
