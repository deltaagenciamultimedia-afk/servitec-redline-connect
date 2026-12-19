import { createFileRoute } from "@tanstack/react-router";
import { Ruler } from "lucide-react";

import fresado from "@/assets/fresado.jpg.asset.json";
import { ClosingCta } from "@/components/site/ClosingCta";
import { PageHero } from "@/components/site/PageHero";
import { EQUIPMENT } from "@/lib/equipment";

const TITLE = "Nuestros equipos — SERVITEC LTDA.";
const DESCRIPTION =
  "Centro de mecanizado y torno CNC, tornos paralelos de hasta 4000 mm, fresadora, corte por plasma y oxicorte, y equipos de soldadura MIG y TIG.";

export const Route = createFileRoute("/equipos")({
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
  component: Equipos,
});

function Equipos() {
  return (
    <>
      <PageHero
        eyebrow="Equipos"
        title="Maquinaria lista para cada proyecto."
        image={{
          src: fresado.url,
          alt: "Fresado de una pieza en el taller de Servitec",
          width: 328,
          height: 246,
        }}
      >
        <p>
          El buen funcionamiento de nuestras máquinas, herramientas y dispositivos de medición está
          respaldado por un programa de mantenimiento basado en las recomendaciones de fabricantes y
          expertos.
        </p>
      </PageHero>

      <section className="container-site space-y-6 py-20 lg:py-28">
        <div
          data-reveal
          className="surface grid grid-cols-[3rem_minmax(0,1fr)] items-start gap-5 p-6 sm:p-8"
        >
          <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-primary/8 text-primary">
            <Ruler className="size-5" />
          </span>
          <p className="max-w-3xl text-base leading-relaxed text-muted-foreground lg:text-lg">
            También contamos con un número significativo de dispositivos de medición, como pies de
            rey, micrómetros de exteriores e interiores y comparadores de carátula, en diferentes
            rangos y resoluciones, calibrados por laboratorios acreditados.
          </p>
        </div>

        {EQUIPMENT.map((group, groupIndex) => (
          <div
            key={group.title}
            data-reveal
            className="surface grid gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10"
          >
            <div className="lg:col-span-3">
              <div className="flex items-center gap-4 lg:flex-col lg:items-start">
                <span className="index-badge">{String(groupIndex + 1).padStart(2, "0")}</span>
                <h2 className="text-2xl font-semibold lg:text-3xl">{group.title}</h2>
              </div>
              {group.photos ? (
                <ul className="mt-6 flex flex-wrap gap-3 lg:flex-col">
                  {group.photos.map((photo) => (
                    <li
                      key={photo.src}
                      className="media w-32 bg-card sm:w-40 lg:w-full lg:max-w-44"
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        width={photo.width}
                        height={photo.height}
                        className={`aspect-square w-full ${photo.contain ? "object-contain p-2" : "object-cover"}`}
                      />
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
            <ul className="divide-y divide-border/70 lg:col-span-9">
              {group.items.map((item) => (
                <li
                  key={`${item.name}-${item.model}`}
                  className="grid gap-1 py-4 first:pt-0 last:pb-0 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] sm:gap-8"
                >
                  <div className="min-w-0">
                    <p className="font-medium">{item.name}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{item.model}</p>
                  </div>
                  <p className="min-w-0 text-sm leading-relaxed text-muted-foreground">
                    {item.specs}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <ClosingCta />
    </>
  );
}
