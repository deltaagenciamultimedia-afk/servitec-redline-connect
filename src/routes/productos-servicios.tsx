import { createFileRoute } from "@tanstack/react-router";

import tallerCnc from "@/assets/taller-cnc-takam.png.asset.json";
import { ClosingCta } from "@/components/site/ClosingCta";
import { Eyebrow, PageHero } from "@/components/site/PageHero";
import { PRODUCTS, SERVICES, type CatalogItem } from "@/lib/catalog";

const TITLE = "Productos y servicios — SERVITEC LTDA.";
const DESCRIPTION =
  "Productos mecanizados a medida y servicios de mecanizado CNC y convencional, soldadura, estructuras metálicas, tuberías y mantenimiento industrial.";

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
        eyebrow="Productos y servicios"
        title="Del plano a la pieza terminada."
        image={{
          src: tallerCnc.url,
          alt: "Centros de mecanizado CNC TAKAM en el taller de Servitec",
          width: 1448,
          height: 1086,
        }}
      >
        <p>
          Fabricamos y reparamos partes de maquinaria en acero, fundición nodular y gris, bronce,
          aluminio y otros materiales, y prestamos servicios de mecanizado, soldadura y montaje.
        </p>
      </PageHero>

      <section id="productos" className="container-site scroll-mt-24 py-20 lg:py-28">
        <div data-reveal className="mb-12">
          <Eyebrow>01 · Productos</Eyebrow>
          <h2 className="mt-6 max-w-2xl text-3xl leading-[1.1] font-semibold sm:text-4xl lg:text-5xl">
            Servicios de mecanizado (Convencional y CNC).
          </h2>
        </div>
        <CatalogList items={PRODUCTS} />
      </section>

      <section id="servicios" className="scroll-mt-24 bg-secondary">
        <div className="container-site py-20 lg:py-28">
          <div data-reveal className="mb-12">
            <Eyebrow>02 · Servicios</Eyebrow>
            <h2 className="mt-6 max-w-2xl text-3xl leading-[1.1] font-semibold sm:text-4xl lg:text-5xl">
              Estructuras y Elementos Soldados.
            </h2>
          </div>
          <CatalogList items={SERVICES} />
        </div>
      </section>

      <div className="pt-20 lg:pt-28">
        <ClosingCta />
      </div>
    </>
  );
}
