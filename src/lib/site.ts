export const SITE = {
  name: "SERVITEC LTDA.",
  tagline: "Ingeniería, precisión y compromiso al servicio de sus proyectos.",
  closing:
    "Soluciones a medida para la industria. No solo fabricamos piezas, construimos confianza.",
  phoneDisplay: "312 622 2604",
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

// Only networks with a confirmed link are listed; add Facebook and TikTok here when available.
export const SOCIALS: ReadonlyArray<{ id: SocialId; label: string; href: string }> = [
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/servi_tecoficial/?hl=es",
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
