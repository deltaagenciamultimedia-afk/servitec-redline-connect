import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { DEFAULT_WHATSAPP_MESSAGE, SITE, whatsappUrl } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

export function ClosingCta() {
  return (
    <section className="container-site pb-20 lg:pb-28">
      <div
        data-reveal
        className="brand-glow grid gap-10 rounded-[2rem] px-7 py-14 text-primary-foreground shadow-lift sm:px-12 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-end lg:px-16 lg:py-20"
      >
        <h2 data-reveal="left" className="text-3xl leading-[1.1] font-semibold sm:text-4xl lg:text-5xl">
          {SITE.closing}
        </h2>
        <div data-reveal="right" data-reveal-delay={120} className="flex flex-col gap-3 sm:flex-row lg:justify-end">
          <Link to="/contacto" className="group btn btn-light">
            Solicitar cotización
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <a
            href={whatsappUrl(DEFAULT_WHATSAPP_MESSAGE)}
            target="_blank"
            rel="noreferrer"
            className="btn btn-glass"
          >
            <WhatsAppIcon className="size-4" />
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
