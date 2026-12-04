import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { DEFAULT_WHATSAPP_MESSAGE, SITE, whatsappUrl } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

export function ClosingCta() {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="container-site grid gap-10 py-20 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-end lg:py-28">
        <h2 data-reveal className="text-3xl leading-[1.1] font-semibold sm:text-4xl lg:text-5xl">
          {SITE.closing}
        </h2>
        <div
          data-reveal
          data-reveal-delay={150}
          className="flex flex-col gap-3 sm:flex-row lg:justify-end"
        >
          <Link
            to="/contacto"
            className="group inline-flex h-13 items-center justify-center gap-2 bg-primary-foreground px-7 text-sm font-medium text-foreground transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-ink/30"
          >
            Solicitar cotización
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <a
            href={whatsappUrl(DEFAULT_WHATSAPP_MESSAGE)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-13 items-center justify-center gap-2 border border-primary-foreground/40 px-7 text-sm font-medium transition-colors hover:bg-primary-foreground/10"
          >
            <WhatsAppIcon className="size-4" />
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
