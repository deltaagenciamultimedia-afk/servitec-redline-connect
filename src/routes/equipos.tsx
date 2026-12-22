import { createFileRoute } from "@tanstack/react-router";
import { Ruler } from "lucide-react";

import equipoConformado from "@/assets/equipo-conformado.jpeg.asset.json";
import equipoSoldadura from "@/assets/equipo-soldadura.jpeg.asset.json";
import cortePlasma from "@/assets/corte-plasma-cnc.png.asset.json";
import mecanizado from "@/assets/mecanizado-equipos.png.asset.json";
import procesoMecanizado from "@/assets/mecanizado-proceso.jpeg.asset.json";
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
          src: mecanizado.url,
          alt: "Proceso de mecanizado de una pieza metálica",
          width: 1448,
          height: 1086,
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
            <div data-reveal="left" className="lg:col-span-3">
              <div className="flex items-center gap-4 lg:flex-col lg:items-start">
                <span className="index-badge">{String(groupIndex + 1).padStart(2, "0")}</span>
                <h2 className="text-2xl font-semibold lg:text-3xl">{group.title}</h2>
              </div>
              {group.title === "Mecanizado" && (
                <div className="media mt-6 max-w-72">
                  <img
                    src={procesoMecanizado.url}
                    alt="Mecanizado de una pieza metálica con refrigerante"
                    data-reveal="image"
                    width={720}
                    height={1600}
                    loading="lazy"
                    className="h-auto w-full"
                  />
                </div>
              )}
              {group.title === "Corte" && (
                <div className="media mt-6 max-w-72">
                  <img
                    src={cortePlasma.url}
                    alt="Mesa de corte por plasma CNC cortando una lámina de acero"
                    data-reveal="image"
                    width={1370}
                    height={1148}
                    loading="lazy"
                    className="h-auto w-full"
                  />
                </div>
              )}
              {group.title === "Soldadura" && (
                <div className="media mt-6 max-w-72">
                  <img
                    src={equipoSoldadura.url}
                    alt="Equipo de soldadura con antorcha y pinza de masa"
                    data-reveal="image"
                    width={592}
                    height={337}
                    loading="lazy"
                    className="h-auto w-full"
                  />
                </div>
              )}
              {group.title === "Conformado y apoyo" && (
                <div className="media mt-6 max-w-72">
                  <img
                    src={equipoConformado.url}
                    alt="Pulidora angular con disco de corte"
                    data-reveal="image"
                    width={368}
                    height={368}
                    loading="lazy"
                    className="h-auto w-full"
                  />
                </div>
              )}
            </div>
            <ul className="divide-y divide-border/70 lg:col-span-9">
              {group.items.map((item, index) => (
                <li
                  key={`${item.name}-${item.model}`}
                  data-reveal
                  data-reveal-delay={(index % 3) * 60}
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
