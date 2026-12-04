import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import hero from "@/assets/hero.jpg.asset.json";
import taller from "@/assets/taller-cnc.jpg.asset.json";
import torno from "@/assets/torno.jpg.asset.json";
import certificaciones from "@/assets/certificaciones.jpg.asset.json";
import { ClosingCta } from "@/components/site/ClosingCta";
import { AnimatedHeadline, CountUp } from "@/components/site/motion";
import { Eyebrow } from "@/components/site/PageHero";
import { PRODUCTS, SERVICES } from "@/lib/catalog";
import { CLIENTS, SITE } from "@/lib/site";

const TITLE = "SERVITEC LTDA. — Ingeniería, precisión y compromiso";
const DESCRIPTION =
  "Empresa metalmecánica con más de 46 años de experiencia en fabricación, reparación y mantenimiento de componentes mecanizados y estructuras soldadas.";

export const Route = createFileRoute("/")({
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
  component: Index,
});

const STATS = [
  { value: "46+", label: "Años de experiencia" },
  { value: "ISO 9001", label: "Calidad certificada desde 2005" },
  { value: "ISO 45001", label: "Seguridad y salud en el trabajo" },
] as const;

const MACHINES = [
  { name: "Centro de mecanizado CNC", spec: "800 × 500 × 500 mm" },
  { name: "Torno CNC", spec: "Ø 550 × 2000 mm" },
  { name: "Torno paralelo", spec: "Ø 1000 × 4000 mm" },
  { name: "Corte por plasma", spec: "Hasta 3/4″ en inoxidable" },
] as const;

function Index() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-ink-foreground">
        <img
          src={hero.url}
          alt=""
          fetchPriority="high"
          width={1350}
          height={647}
          className="ken-burns absolute inset-0 -z-20 size-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink/95 via-ink/65 to-ink/10" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-2/5 bg-linear-to-t from-ink/90 to-transparent" />

        <div className="container-site flex min-h-[min(calc(100svh-4.5rem),54rem)] flex-col justify-end pt-24 pb-10 lg:pb-14">
          <div className="max-w-4xl">
            <div className="rise-in">
              <Eyebrow tone="dark">Industria metalmecánica · Más de 46 años</Eyebrow>
            </div>
            <h1 className="mt-7 text-[2.6rem] leading-[1.02] font-semibold sm:text-6xl lg:text-[5.25rem]">
              <AnimatedHeadline text={SITE.tagline} delay={200} />
            </h1>
            <p
              className="rise-in mt-7 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg"
              style={{ animationDelay: "850ms" }}
            >
              Fabricamos, reparamos y mantenemos componentes mecanizados y estructuras soldadas para
              la industria en general.
            </p>
            <div
              className="rise-in mt-9 flex flex-col gap-3 sm:flex-row"
              style={{ animationDelay: "1000ms" }}
            >
              <Link
                to="/contacto"
                className="group inline-flex h-13 items-center justify-center gap-2 bg-primary px-7 text-sm font-medium text-primary-foreground transition-all hover:-translate-y-0.5 hover:bg-brand-deep hover:shadow-xl hover:shadow-primary/30"
              >
                Solicitar cotización
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                to="/productos-servicios"
                className="inline-flex h-13 items-center justify-center gap-2 border border-ink-border px-7 text-sm font-medium transition-colors hover:bg-ink-foreground hover:text-ink"
              >
                Productos y servicios
              </Link>
            </div>
          </div>

          <dl
            className="rise-in mt-16 grid gap-6 border-t border-ink-border pt-8 sm:grid-cols-3 lg:mt-24"
            style={{ animationDelay: "1200ms" }}
          >
            {STATS.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-3xl font-semibold tracking-tight lg:text-4xl">
                  {stat.value === "46+" ? (
                    <>
                      <CountUp to={46} delay={1300} />+
                    </>
                  ) : (
                    stat.value
                  )}
                </dd>
                <p className="mt-1 text-sm text-ink-muted">{stat.label}</p>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="container-site grid gap-12 py-20 lg:grid-cols-12 lg:gap-16 lg:py-32">
        <div data-reveal className="lg:col-span-7">
          <Eyebrow>Conoce a Servitec</Eyebrow>
          <h2 className="mt-6 text-3xl leading-[1.1] font-semibold sm:text-4xl lg:text-5xl">
            Más de 46 años ofreciendo soluciones de alta calidad a la industria.
          </h2>
          <div className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground lg:text-lg">
            <p>
              SERVITEC LTDA. es una empresa metalmecánica con más de 46 años de experiencia, próxima
              a cumplir 47 años de trayectoria, reconocida por ofrecer soluciones de alta calidad en
              la fabricación, reparación y mantenimiento de componentes mecanizados y estructuras
              soldadas para la industria en general.
            </p>
            <p>
              Contamos con un equipo de trabajo altamente calificado y comprometido con la
              excelencia, que desarrolla cada proyecto bajo principios de responsabilidad,
              transparencia, innovación y respeto hacia nuestros clientes, proveedores y aliados
              estratégicos.
            </p>
            <p>
              Nuestra experiencia y compromiso nos permiten brindar soluciones confiables,
              eficientes y adaptadas a las necesidades de cada cliente, contribuyendo al crecimiento
              y desarrollo del sector industrial.
            </p>
          </div>
          <Link
            to="/nosotros"
            className="group mt-10 inline-flex items-center gap-2 border-b border-foreground pb-1 text-sm font-medium"
          >
            Más sobre nosotros
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <div data-reveal data-reveal-delay={120} className="lg:col-span-5">
          <img
            src={taller.url}
            alt="Taller de mecanizado CNC de Servitec"
            data-reveal="image"
            loading="lazy"
            width={710}
            height={846}
            className="aspect-4/5 w-full object-cover"
          />
        </div>
      </section>

      <section className="border-y border-border bg-secondary">
        <div className="container-site py-20 lg:py-32">
          <div data-reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <Eyebrow>Productos y servicios</Eyebrow>
              <h2 className="mt-6 max-w-2xl text-3xl leading-[1.1] font-semibold sm:text-4xl lg:text-5xl">
                Del plano a la pieza terminada.
              </h2>
            </div>
            <Link
              to="/productos-servicios"
              className="group inline-flex items-center gap-2 border-b border-foreground pb-1 text-sm font-medium"
            >
              Ver todo
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-14 grid gap-px bg-border lg:grid-cols-2">
            {[
              { title: "Productos", items: PRODUCTS },
              { title: "Servicios", items: SERVICES },
            ].map((group, groupIndex) => (
              <div
                key={group.title}
                data-reveal
                data-reveal-delay={groupIndex * 140}
                className="bg-background p-8 lg:p-12"
              >
                <p className="eyebrow text-muted-foreground">0{groupIndex + 1}</p>
                <h3 className="mt-3 text-2xl font-semibold lg:text-3xl">{group.title}</h3>
                <ul className="mt-8">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="group grid grid-cols-[3.5rem_minmax(0,1fr)] items-center gap-4 border-t border-border py-3.5 transition-colors hover:border-primary"
                    >
                      <img
                        src={item.image}
                        alt=""
                        loading="lazy"
                        width={56}
                        height={56}
                        className="size-14 object-cover"
                      />
                      <span className="min-w-0 text-base font-medium transition-transform duration-300 group-hover:translate-x-1.5">
                        {item.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-site py-20 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div data-reveal data-reveal-delay={120} className="lg:col-span-5">
            <Eyebrow>Maquinaria</Eyebrow>
            <h2 className="mt-6 text-3xl leading-[1.1] font-semibold sm:text-4xl lg:text-5xl">
              Capacidad instalada para piezas de gran formato.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground lg:text-lg">
              Máquinas, herramientas e instrumentos de medición respaldados por un programa de
              mantenimiento y calibración en laboratorios acreditados.
            </p>
            <ul className="mt-8">
              {MACHINES.map((machine) => (
                <li
                  key={machine.name}
                  className="flex items-baseline justify-between gap-4 border-t border-border py-4 transition-colors last:border-b hover:text-primary"
                >
                  <span className="min-w-0 font-medium">{machine.name}</span>
                  <span className="shrink-0 font-mono text-xs text-muted-foreground">
                    {machine.spec}
                  </span>
                </li>
              ))}
            </ul>
            <Link
              to="/equipos"
              className="group mt-10 inline-flex items-center gap-2 border-b border-foreground pb-1 text-sm font-medium"
            >
              Ver todos los equipos
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div data-reveal className="lg:col-span-7">
            <img
              src={torno.url}
              alt="Torno paralelo CW62100 en el taller de Servitec"
              data-reveal="image"
              loading="lazy"
              width={1051}
              height={533}
              className="aspect-4/3 w-full object-cover lg:h-full lg:aspect-auto"
            />
          </div>
        </div>
      </section>

      <section className="bg-ink text-ink-foreground">
        <div className="container-site grid gap-12 py-20 lg:grid-cols-12 lg:items-center lg:gap-16 lg:py-28">
          <div data-reveal className="lg:col-span-7">
            <Eyebrow tone="dark">Sistema de gestión integral</Eyebrow>
            <h2 className="mt-6 text-3xl leading-[1.1] font-semibold sm:text-4xl lg:text-5xl">
              Calidad y seguridad certificadas.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted lg:text-lg">
              Estamos comprometidos con la calidad y la seguridad. Contamos con certificación bajo
              la norma NTC ISO 9001 y la certificación internacional IQNet; de igual forma, nuestro
              Sistema de Seguridad y Salud en el Trabajo está certificado bajo la norma NTC ISO
              45001.
            </p>
          </div>
          <div data-reveal data-reveal-delay={120} className="lg:col-span-5">
            <img
              src={certificaciones.url}
              alt="Certificaciones Icontec ISO 9001 e ISO 45001"
              loading="lazy"
              width={300}
              height={273}
              className="w-full max-w-xs lg:ml-auto"
            />
          </div>
        </div>
      </section>

      <section className="container-site py-20 lg:py-28">
        <Eyebrow>Clientes</Eyebrow>
        <h2 data-reveal className="mt-6 max-w-2xl text-2xl leading-tight font-semibold sm:text-3xl">
          Empresas que han confiado en nuestro trabajo.
        </h2>
        <ul className="mt-10 grid grid-cols-2 border-t border-l border-border sm:grid-cols-3 lg:grid-cols-6">
          {CLIENTS.map((client, index) => (
            <li
              key={client}
              data-reveal
              data-reveal-delay={index * 50}
              className="flex h-24 items-center justify-center border-r border-b border-border px-3 text-center font-display text-lg font-medium text-muted-foreground transition-colors duration-300 hover:bg-ink hover:text-ink-foreground"
            >
              {client}
            </li>
          ))}
        </ul>
      </section>

      <ClosingCta />
    </>
  );
}
