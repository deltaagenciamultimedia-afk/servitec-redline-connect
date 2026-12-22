import { Link } from "@tanstack/react-router";

import { NAV, SITE, SOCIALS, whatsappUrl, DEFAULT_WHATSAPP_MESSAGE } from "@/lib/site";
import { SocialIcon, WhatsAppIcon } from "./icons";
import { LogoOnDark } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="ink-glow text-ink-foreground">
      <div className="container-site py-16 lg:py-24">
        <p className="max-w-4xl font-display text-3xl leading-[1.1] font-medium tracking-tight sm:text-4xl lg:text-5xl">
          {SITE.tagline}
        </p>

        <div className="mt-16 grid gap-12 border-t border-ink-border pt-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <LogoOnDark />
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-muted">
              Más de 46 años fabricando, reparando y manteniendo componentes mecanizados y
              estructuras soldadas para la industria.
            </p>
          </div>

          <div>
            <p className="eyebrow text-ink-muted">Sitio</p>
            <ul className="mt-4 space-y-2 text-sm">
              {NAV.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="transition-colors hover:text-steel">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-ink-muted">Contactos</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href={SITE.phoneHref} className="transition-colors hover:text-steel">
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="break-all transition-colors hover:text-steel"
                >
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow text-ink-muted">Síguenos</p>
            <div className="mt-4 flex gap-2">
              <a
                href={whatsappUrl(DEFAULT_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="inline-flex size-11 items-center justify-center rounded-full border border-ink-border bg-ink-foreground/6 transition-colors hover:bg-ink-foreground hover:text-ink"
              >
                <WhatsAppIcon className="size-4.5" />
              </a>
              {SOCIALS.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="inline-flex size-11 items-center justify-center rounded-full border border-ink-border bg-ink-foreground/6 transition-colors hover:bg-ink-foreground hover:text-ink"
                >
                  <SocialIcon id={social.id} className="size-4.5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-ink-border pt-8 text-xs text-ink-muted sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} SERVITEC LTDA. Todos los derechos reservados.</p>
          <p>Certificados ISO 9001 e ISO 45001</p>
        </div>
      </div>
    </footer>
  );
}
