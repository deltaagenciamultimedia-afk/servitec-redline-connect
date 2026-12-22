export const SITE = {
  name: "SERVITEC LTDA.",
  tagline: "Soluciones Metalmecánicas confiables para cada proyecto.",
  closing:
    "Soluciones a medida para la industria. No solo fabricamos piezas, construimos confianza.",
  phoneDisplay: "3126222604",
  phoneHref: "tel:+573126222604",
  whatsappNumber: "573126222604",
  email: "ventas@servitecltda.com",
} as const;

export const NAV = [
  { to: "/", label: "Inicio" },
  { to: "/nosotros", label: "Nosotros" },
  { to: "/productos-servicios", label: "Productos y servicios" },
  { to: "/equipos", label: "Equipos" },
  { to: "/contacto", label: "Contacto" },
] as const;

export type SocialId = "instagram" | "facebook" | "tiktok";

export const SOCIALS: ReadonlyArray<{
  id: SocialId;
  label: string;
  handle: string;
  href: string;
}> = [
  {
    id: "instagram",
    label: "Instagram",
    handle: "@servitec_ltda",
    href: "https://www.instagram.com/servitec_ltda/",
  },
  {
    id: "facebook",
    label: "Facebook",
    handle: "Servitec Ltda.",
    href: "https://www.facebook.com/profile.php?id=61595504411362&locale=es_LA",
  },
  {
    id: "tiktok",
    label: "TikTok",
    handle: "@servitec_ltda",
    href: "https://www.tiktok.com/@servitec_ltda",
  },
];

export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${SITE.whatsappNumber}`;
  const text = message?.trim();
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export const DEFAULT_WHATSAPP_MESSAGE = "Hola, Servitec. Quisiera solicitar una cotización.";

export const CLIENTS = [
  "Ecopetrol",
  "Reficar",
  "Cotecmar",
  "Chevron",
  "Promigas",
  "Essentia",
  "Biofilm",
  "Coltugs",
  "Emgesa",
  "Serport",
  "Servimet",
] as const;
