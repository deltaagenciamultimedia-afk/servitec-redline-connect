import { describe, expect, it } from "vitest";

import { SITE, SOCIALS, whatsappUrl } from "@/lib/site";

describe("Servitec contact destinations", () => {
  it("calls the approved contact number", () => {
    expect(SITE.phoneHref).toBe("tel:+573126222604");
  });

  it("opens the new Instagram account", () => {
    expect(SOCIALS.find((social) => social.id === "instagram")?.href).toBe(
      "https://www.instagram.com/servitec_ltda/",
    );
  });

  it("opens the approved Facebook profile", () => {
    expect(SOCIALS.find((social) => social.id === "facebook")?.href).toBe(
      "https://www.facebook.com/profile.php?id=61595504411362&locale=es_LA",
    );
  });

  it("opens the approved TikTok account", () => {
    expect(SOCIALS.find((social) => social.id === "tiktok")?.href).toBe(
      "https://www.tiktok.com/@servitec_ltda",
    );
  });

  it("encodes a quotation message without losing accents or line breaks", () => {
    const url = new URL(whatsappUrl("Cotización de eje\nEmpresa naval"));
    expect(url.searchParams.get("text")).toBe("Cotización de eje\nEmpresa naval");
  });
});