import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";

import { SocialIcon, WhatsAppIcon } from "@/components/site/icons";
import { PageHero } from "@/components/site/PageHero";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { DEFAULT_WHATSAPP_MESSAGE, SITE, SOCIALS, whatsappUrl } from "@/lib/site";

const TITLE = "Contacto — SERVITEC LTDA.";
const DESCRIPTION =
  "Escríbanos por WhatsApp, llámenos al 312 622 2604 o envíenos un correo para cotizar su proyecto metalmecánico.";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contacto,
});

function Contacto() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const lines = [
      `Hola, Servitec. Soy ${name.trim()}${company.trim() ? ` de ${company.trim()}` : ""}.`,
      message.trim(),
    ];
    window.open(whatsappUrl(lines.join("\n\n")), "_blank", "noopener,noreferrer");
  }

  const channels = [
    {
      label: "WhatsApp",
      value: SITE.phoneDisplay,
      href: whatsappUrl(DEFAULT_WHATSAPP_MESSAGE),
      external: true,
      icon: <WhatsAppIcon className="size-5" />,
    },
    {
      label: "Llámenos",
      value: SITE.phoneDisplay,
      href: SITE.phoneHref,
      external: false,
      icon: <Phone className="size-5" />,
    },
    {
      label: "Correo electrónico",
      value: SITE.email,
      href: `mailto:${SITE.email}`,
      external: false,
      icon: <Mail className="size-5" />,
    },
    ...SOCIALS.map((social) => ({
      label: social.label,
      value: "@servi_tecoficial",
      href: social.href,
      external: true,
      icon: <SocialIcon id={social.id} className="size-5" />,
    })),
  ];

  return (
    <>
      <PageHero eyebrow="Contacto" title="Hablemos de su proyecto.">
        <p>
          Cuéntenos qué necesita fabricar, reparar o mantener. Le respondemos directamente por el
          canal que prefiera.
        </p>
      </PageHero>

      <section className="container-site grid gap-16 py-20 lg:grid-cols-12 lg:py-28">
        <div data-reveal className="lg:col-span-6">
          <ul>
            {channels.map((channel) => (
              <li key={channel.label} className="border-t border-border last:border-b">
                <a
                  href={channel.href}
                  {...(channel.external ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="group grid grid-cols-[2.75rem_minmax(0,1fr)_auto] items-center gap-4 py-6"
                >
                  <span className="inline-flex size-11 items-center justify-center border border-border text-primary transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                    {channel.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="eyebrow block text-muted-foreground">{channel.label}</span>
                    <span className="mt-1 block truncate font-display text-xl font-medium sm:text-2xl">
                      {channel.value}
                    </span>
                  </span>
                  <ArrowUpRight className="size-5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal className="lg:col-span-6">
          <form onSubmit={handleSubmit} className="bg-secondary p-7 sm:p-10">
            <h2 className="text-2xl font-semibold sm:text-3xl">Solicite una cotización</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Al enviar, se abrirá WhatsApp con su mensaje listo para Servitec.
            </p>
            <div className="mt-8 space-y-5">
              <div className="space-y-2">
                <Label htmlFor="name">Nombre</Label>
                <Input
                  id="name"
                  required
                  maxLength={80}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="h-12 bg-background"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="company">Empresa (opcional)</Label>
                <Input
                  id="company"
                  maxLength={80}
                  value={company}
                  onChange={(event) => setCompany(event.target.value)}
                  className="h-12 bg-background"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">¿Qué necesita?</Label>
                <Textarea
                  id="message"
                  required
                  rows={5}
                  maxLength={800}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  className="bg-background"
                />
              </div>
            </div>
            <button
              type="submit"
              className="mt-8 inline-flex h-13 w-full items-center justify-center gap-2 bg-primary px-7 text-sm font-medium text-primary-foreground transition-colors hover:bg-brand-deep"
            >
              <WhatsAppIcon className="size-4" />
              Enviar por WhatsApp
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
