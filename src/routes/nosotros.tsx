import { createFileRoute } from "@tanstack/react-router";
import { Eye, Target } from "lucide-react";

import fachada from "@/assets/fachada-sede.jpg.asset.json";
import equipo from "@/assets/equipo-servitec.jpg.asset.json";
import certificaciones from "@/assets/certificaciones.jpg.asset.json";
import { ClosingCta } from "@/components/site/ClosingCta";
import { DarkPanel, Eyebrow, PageHero } from "@/components/site/PageHero";

const TITLE = "Nosotros — SERVITEC LTDA.";
const DESCRIPTION =
  "Conozca a Servitec: más de 47 años de trayectoria, misión, visión, certificaciones ISO 9001 e ISO 45001 y política de gestión integral.";

export const Route = createFileRoute("/nosotros")({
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
  component: Nosotros,
});

const POLICY = [
  "Promover el pensamiento basado en riesgos y oportunidades, generando un mayor compromiso y fidelización con nuestros grupos de interés.",
  "Desarrollar estrategias que fortalezcan las competencias técnicas y humanas de nuestros colaboradores.",
  "Prevenir accidentes de trabajo y enfermedades laborales mediante la identificación y el control permanente de los peligros.",
  "Valorar los riesgos y garantizar los controles necesarios para llevarlos a niveles tolerables.",
  "Cumplir la normatividad legal vigente y los demás requisitos aplicables en calidad, seguridad y salud en el trabajo.",
  "Suministrar los recursos necesarios para brindar un buen servicio y mantener nuestro sistema de gestión.",
  "Impulsar y apoyar la mejora continua y la eficacia de nuestro sistema de gestión.",
] as const;

function Nosotros() {
  return (
    <>
      <PageHero
        eyebrow="Nosotros"
        title="Conoce quiénes somos."
        image={{
          src: fachada.url,
          alt: "Fachada de la sede de Servitec",
          width: 1280,
          height: 731,
        }}
      >
        <p>Una empresa metalmecánica con más de 47 años de experiencia.</p>
      </PageHero>

      <section className="container-site grid gap-10 py-20 lg:grid-cols-12 lg:gap-16 lg:py-28">
        <div data-reveal className="lg:col-span-6">
          <Eyebrow>Conoce a Servitec</Eyebrow>
          <p className="mt-6 font-display text-2xl leading-snug font-medium tracking-tight sm:text-3xl">
            SERVITEC LTDA. es reconocida por ofrecer soluciones de alta calidad en la fabricación,
            reparación y mantenimiento de componentes mecanizados y estructuras soldadas para la
            industria en general.
          </p>
        </div>
        <div
          data-reveal
          data-reveal-delay={120}
          className="space-y-5 text-base leading-relaxed text-muted-foreground lg:col-span-6 lg:pt-14 lg:text-lg"
        >
          <p>
            Contamos con un equipo de trabajo altamente calificado y comprometido con la excelencia,
            que desarrolla cada proyecto bajo principios de responsabilidad, transparencia,
            innovación y respeto hacia nuestros clientes, proveedores y aliados estratégicos.
          </p>
          <p>
            Nuestra experiencia y compromiso nos permiten brindar soluciones confiables, eficientes
            y adaptadas a las necesidades de cada cliente, contribuyendo al crecimiento y desarrollo
            del sector industrial.
          </p>
        </div>
      </section>

      <section className="container-site pb-20 lg:pb-28">
        <figure data-reveal className="media mx-auto max-w-3xl">
          <img
            src={equipo.url}
            alt="Equipo de trabajo de Servitec en el taller"
            data-reveal="image"
            loading="lazy"
            width={648}
            height={450}
            className="aspect-3/2 w-full object-cover"
          />
        </figure>
        <p className="mt-5 text-center text-sm text-muted-foreground">Equipo Servitec</p>
      </section>

      <section className="bg-secondary">
        <div className="container-site grid gap-6 py-20 lg:grid-cols-2 lg:py-28">
          <article data-reveal className="surface p-7 sm:p-10">
            <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-primary/8 text-primary">
              <Target className="size-5" />
            </span>
            <h2 className="mt-6 text-2xl font-semibold lg:text-3xl">Misión</h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground lg:text-lg">
              En SERVITEC LTDA. contribuimos al desarrollo de la industria ofreciendo soluciones de
              fabricación y recuperación de componentes mecanizados y soldados. Nos respaldamos en
              un equipo humano competente, tecnologías adecuadas y un Sistema de Gestión Integral
              que garantiza la calidad de nuestros servicios, promueve la mejora continua y genera
              valor para nuestros clientes, proveedores y accionistas.
            </p>
          </article>
          <article data-reveal data-reveal-delay={140} className="surface p-7 sm:p-10">
            <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-primary/8 text-primary">
              <Eye className="size-5" />
            </span>
            <h2 className="mt-6 text-2xl font-semibold lg:text-3xl">Visión</h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground lg:text-lg">
              Consolidarnos para el año 2030 como el proveedor de confianza de servicios
              metalmecánicos de nuestros clientes, por la excelente atención, calidad, cumplimiento
              e innovación en el servicio, garantizando un crecimiento rentable y sostenible.
            </p>
          </article>
        </div>
      </section>

      <section className="container-site pt-20 lg:pt-28">
        <DarkPanel>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div data-reveal className="lg:col-span-7">
              <Eyebrow tone="dark">Certificaciones</Eyebrow>
              <h2 className="mt-6 text-3xl leading-[1.1] font-semibold sm:text-4xl lg:text-5xl">
                Un sistema de gestión certificado desde 2005.
              </h2>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-ink-muted lg:text-lg">
                <p>
                  En la búsqueda constante de la mejora de nuestros procesos y la satisfacción de
                  los clientes, desde el año 2005 contamos con un sistema de gestión de la calidad
                  certificado bajo la norma ISO 9001.
                </p>
                <p>
                  Nos ocupamos de mantener y fortalecer las competencias de nuestro talento humano,
                  y velamos por su protección, seguridad, salud y el bienestar de sus familias. Como
                  forma de reafirmar ese compromiso, nuestro Sistema de Gestión de Seguridad y Salud
                  en el Trabajo está certificado bajo la norma ISO 45001.
                </p>
              </div>
            </div>
            <div data-reveal data-reveal-delay={120} className="lg:col-span-5">
              <div className="surface max-w-xs p-6 lg:ml-auto">
                <img
                  src={certificaciones.url}
                  alt="Certificaciones Icontec ISO 9001 e ISO 45001"
                  loading="lazy"
                  width={300}
                  height={273}
                  className="w-full"
                />
              </div>
            </div>
          </div>
        </DarkPanel>
      </section>

      <section className="container-site grid gap-12 py-20 lg:grid-cols-12 lg:gap-16 lg:py-28">
        <div data-reveal className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <Eyebrow>Política de gestión integral</Eyebrow>
          <h2 className="mt-6 text-3xl leading-[1.1] font-semibold sm:text-4xl">
            Calidad para el cliente, seguridad para nuestra gente.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            Es compromiso de SERVITEC la fabricación y reparación de productos metalmecánicos de
            calidad que cumplan y satisfagan los requisitos de nuestros clientes. La seguridad, la
            salud y la protección de nuestros colaboradores y partes interesadas son prioridad en el
            desarrollo de nuestras actividades.
          </p>
        </div>
        <ol className="space-y-3 lg:col-span-7">
          {POLICY.map((item, index) => (
            <li
              key={item}
              data-reveal
              data-reveal-delay={index * 60}
              className="surface grid grid-cols-[2.25rem_minmax(0,1fr)] items-start gap-4 rounded-2xl p-5"
            >
              <span className="index-badge">{String(index + 1).padStart(2, "0")}</span>
              <span className="pt-1.5 leading-relaxed">{item}</span>
            </li>
          ))}
        </ol>
      </section>

      <ClosingCta />
    </>
  );
}
