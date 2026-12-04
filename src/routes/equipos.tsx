import { createFileRoute } from "@tanstack/react-router";

import torno from "@/assets/torno.jpg.asset.json";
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
      <PageHero eyebrow="Equipos" title="Maquinaria lista para cada proyecto.">
        <p>
          El buen funcionamiento de nuestras máquinas, herramientas y dispositivos de medición está
          respaldado por un programa de mantenimiento basado en las recomendaciones de fabricantes y
          expertos.
        </p>
      </PageHero>

      <section className="container-site py-16 lg:py-24">
        <img
          src={torno.url}
          alt="Torno paralelo CW62100 en el taller de Servitec"
          data-reveal="image"
          fetchPriority="high"
          width={1051}
          height={533}
          className="aspect-2/1 w-full object-cover"
        />
        <p
          data-reveal
          className="mt-8 max-w-3xl text-base leading-relaxed text-muted-foreground lg:text-lg"
        >
          También contamos con un número significativo de dispositivos de medición, como pies de
          rey, micrómetros de exteriores e interiores y comparadores de carátula, en diferentes
          rangos y resoluciones, calibrados por laboratorios acreditados.
        </p>
      </section>

      <section className="container-site pb-20 lg:pb-28">
        {EQUIPMENT.map((group, groupIndex) => (
          <div
            key={group.title}
            data-reveal
            className="grid gap-6 border-t border-foreground py-12 lg:grid-cols-12 lg:gap-16"
          >
            <div className="lg:col-span-3">
              <p className="font-mono text-xs text-primary">
                {String(groupIndex + 1).padStart(2, "0")}
              </p>
              <h2 className="mt-2 text-2xl font-semibold lg:text-3xl">{group.title}</h2>
            </div>
            <ul className="lg:col-span-9">
              {group.items.map((item) => (
                <li
                  key={`${item.name}-${item.model}`}
                  className="grid gap-1 border-b border-border py-4 transition-colors first:pt-0 hover:border-primary sm:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] sm:gap-8"
                >
                  <div className="min-w-0">
                    <p className="font-medium">{item.name}</p>
                    <p className="font-mono text-xs text-muted-foreground">{item.model}</p>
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
