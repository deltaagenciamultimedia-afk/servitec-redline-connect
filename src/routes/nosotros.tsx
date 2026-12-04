import { createFileRoute } from "@tanstack/react-router";

import fachada from "@/assets/fachada.jpg.asset.json";
import certificaciones from "@/assets/certificaciones.jpg.asset.json";
import { ClosingCta } from "@/components/site/ClosingCta";
import { Eyebrow, PageHero } from "@/components/site/PageHero";

const TITLE = "Nosotros — SERVITEC LTDA.";
const DESCRIPTION =
  "Conozca a Servitec: más de 46 años de trayectoria, misión, visión, certificaciones ISO 9001 e ISO 45001 y política de gestión integral.";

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
      <PageHero eyebrow="Nosotros" title="Conoce a Servitec">
        <p>
          Una empresa metalmecánica con más de 46 años de experiencia, próxima a cumplir 47 años de
          trayectoria.
        </p>
      </PageHero>

      <section className="container-site grid gap-12 py-20 lg:grid-cols-12 lg:gap-16 lg:py-28">
        <div data-reveal className="lg:col-span-6">
          <img
            src={fachada.url}
            alt="Fachada de la sede de Servitec"
            fetchPriority="high"
            width={1067}
            height={551}
            className="aspect-4/3 w-full object-cover"
          />
        </div>
        <div
          data-reveal
          data-reveal-delay={120}
          className="space-y-5 text-base leading-relaxed text-muted-foreground lg:col-span-6 lg:text-lg"
        >
          <p className="text-foreground">
            SERVITEC LTDA. es reconocida por ofrecer soluciones de alta calidad en la fabricación,
            reparación y mantenimiento de componentes mecanizados y estructuras soldadas para la
            industria en general.
          </p>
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

      <section className="border-y border-border bg-secondary">
        <div className="container-site grid gap-px bg-border py-0 lg:grid-cols-2">
          <article data-reveal className="bg-secondary py-16 lg:py-24 lg:pr-16">
            <Eyebrow>Misión</Eyebrow>
            <p className="mt-6 text-lg leading-relaxed lg:text-xl">
              En SERVITEC LTDA. trabajamos para impulsar el desarrollo de la industria mediante la
              fabricación, reparación y mantenimiento de componentes mecanizados y estructuras
              soldadas, ofreciendo soluciones confiables, seguras y de alta calidad. Contamos con un
              equipo humano altamente calificado, tecnología adecuada y un Sistema de Gestión
              Integral que nos permite satisfacer las necesidades de nuestros clientes, generar
              valor para nuestros colaboradores, fortalecer las relaciones con proveedores y
              contribuir al bienestar de la comunidad y al crecimiento sostenible de la
              organización.
            </p>
          </article>
          <article
            data-reveal
            data-reveal-delay={140}
            className="bg-secondary py-16 lg:py-24 lg:pl-16"
          >
            <Eyebrow>Visión</Eyebrow>
            <p className="mt-6 text-lg leading-relaxed lg:text-xl">
              Ser reconocidos como el aliado estratégico y proveedor de confianza en servicios
              metalmecánicos, destacándonos por la excelencia en la atención, la calidad de nuestros
              procesos, el cumplimiento de nuestros compromisos y la innovación constante. Buscamos
              generar valor para nuestros clientes, garantizando un crecimiento rentable, sostenible
              y orientado al desarrollo continuo de la industria.
            </p>
          </article>
        </div>
      </section>

      <section className="container-site grid gap-12 py-20 lg:grid-cols-12 lg:items-center lg:gap-16 lg:py-28">
        <div data-reveal className="lg:col-span-7">
          <Eyebrow>Certificaciones</Eyebrow>
          <h2 className="mt-6 text-3xl leading-[1.1] font-semibold sm:text-4xl lg:text-5xl">
            Un sistema de gestión certificado desde 2005.
          </h2>
          <div className="mt-6 space-y-5 text-base leading-relaxed text-muted-foreground lg:text-lg">
            <p>
              En la búsqueda constante de la mejora de nuestros procesos y la satisfacción de los
              clientes, desde el año 2005 contamos con un sistema de gestión de la calidad
              certificado bajo la norma ISO 9001.
            </p>
            <p>
              Nos ocupamos de mantener y fortalecer las competencias de nuestro talento humano, y
              velamos por su protección, seguridad, salud y el bienestar de sus familias. Como forma
              de reafirmar ese compromiso, nuestro Sistema de Gestión de Seguridad y Salud en el
              Trabajo está certificado bajo la norma ISO 45001.
            </p>
          </div>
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
      </section>

      <section className="border-t border-border">
        <div className="container-site grid gap-12 py-20 lg:grid-cols-12 lg:gap-16 lg:py-28">
          <div data-reveal data-reveal-delay={120} className="lg:col-span-5">
            <Eyebrow>Política de gestión integral</Eyebrow>
            <h2 className="mt-6 text-3xl leading-[1.1] font-semibold sm:text-4xl">
              Calidad para el cliente, seguridad para nuestra gente.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              Es compromiso de SERVITEC la fabricación y reparación de productos metalmecánicos de
              calidad que cumplan y satisfagan los requisitos de nuestros clientes. La seguridad, la
              salud y la protección de nuestros colaboradores y partes interesadas son prioridad en
              el desarrollo de nuestras actividades.
            </p>
          </div>
          <ol className="lg:col-span-7">
            {POLICY.map((item, index) => (
              <li
                key={item}
                data-reveal
                data-reveal-delay={index * 60}
                className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 border-t border-border py-5 last:border-b"
              >
                <span className="font-mono text-xs text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
