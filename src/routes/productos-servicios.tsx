import { createFileRoute } from "@tanstack/react-router";

import centro from "@/assets/centro-mecanizado.jpg.asset.json";
import { ClosingCta } from "@/components/site/ClosingCta";
import { Eyebrow, PageHero } from "@/components/site/PageHero";
import { SERVICE_GROUPS, type CatalogItem } from "@/lib/catalog";

const TITLE = "Nuestros servicios — SERVITEC LTDA.";
const DESCRIPTION =
  "Servicios de mecanizado convencional y CNC, y fabricación de estructuras y elementos soldados para la industria.";

export const Route = createFileRoute("/productos-servicios")({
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
  component: ProductosServicios,
});

function CatalogList({ items }: { items: ReadonlyArray<CatalogItem> }) {
  return (
    <ul className="grid gap-5 md:grid-cols-2">
      {items.map((item, index) => (
        <li key={item.name} data-reveal data-reveal-delay={(index % 2) * 100} className="flex">
          <div className="surface lift group grid w-full grid-cols-[5.5rem_minmax(0,1fr)] items-start gap-5 p-5 sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:gap-6 sm:p-6">
            <img
              src={item.image}
              alt={item.name}
              loading={index < 2 ? "eager" : "lazy"}
              width={120}
              height={120}
              className="aspect-square w-full rounded-2xl object-cover"
            />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-primary">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-1.5 text-xl font-semibold transition-colors group-hover:text-primary">
                {item.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

function ProductosServicios() {
  return (
    <>
      <PageHero
        eyebrow="Del plano a la pieza terminada"
        title="Nuestros servicios."
        image={{
          src: centro.url,
          alt: "Centro de mecanizado CNC en el taller de Servitec",
          width: 546,
          height: 410,
        }}
      >
        <p>
          Fabricamos y reparamos partes de maquinaria en acero, fundición nodular y gris, bronce,
          aluminio y otros materiales, y prestamos servicios de mecanizado, soldadura y montaje.
        </p>
      </PageHero>

      {SERVICE_GROUPS.map((group, groupIndex) => (
        <section
          key={group.id}
          id={group.id}
          className={`scroll-mt-24 ${groupIndex % 2 === 1 ? "bg-secondary" : ""}`}
        >
          <div className="container-site py-20 lg:py-28">
            <div data-reveal className="mb-12">
              <Eyebrow>
                {String(groupIndex + 1).padStart(2, "0")} · {group.label}
              </Eyebrow>
              <h2 className="mt-6 max-w-3xl text-3xl leading-[1.1] font-semibold sm:text-4xl lg:text-5xl">
                {group.heading}
              </h2>
            </div>
            <CatalogList items={group.items} />
          </div>
        </section>
      ))}

      <div className="pt-20 lg:pt-28">
        <ClosingCta />
      </div>
    </>
  );
}
