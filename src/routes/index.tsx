import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import hero from "@/assets/hero.jpg.asset.json";
import heroVideo from "@/assets/servitec-portada.mp4.asset.json";
import taller from "@/assets/taller-cnc.jpg.asset.json";
import torno from "@/assets/torno.jpg.asset.json";
import certificaciones from "@/assets/certificaciones.jpg.asset.json";
import { ClosingCta } from "@/components/site/ClosingCta";
import { AnimatedHeadline, CountUp } from "@/components/site/motion";
import { DarkPanel, Eyebrow } from "@/components/site/PageHero";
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

function HeroVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(true);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (preference.matches) video.current?.pause();
      else void video.current?.play().catch(() => setPaused(true));
    };
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  return (
    <>
      <video
        ref={video}
        data-testid="hero-video"
        src={heroVideo.url}
        poster={hero.url}
        autoPlay={!paused}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        onPlay={() => setPaused(false)}
        onPause={() => setPaused(true)}
        className="absolute inset-0 -z-20 size-full object-cover"
      />
      <button
        type="button"
        aria-label={paused ? "Reproducir video de portada" : "Pausar video de portada"}
        onClick={() => {
          if (video.current?.paused) void video.current.play().catch(() => setPaused(true));
          else video.current?.pause();
        }}
        className="btn btn-glass absolute top-5 right-5 z-10 px-4 py-3"
      >
        {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
        <span className="text-xs">{paused ? "Reproducir" : "Pausar"}</span>
      </button>
    </>
  );
}

function Index() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-ink-foreground">
        <HeroVideo />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink/95 via-ink/70 to-ink/15" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-linear-to-t from-ink to-transparent" />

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
              <Link to="/contacto" className="group btn btn-primary">
                Solicitar cotización
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link to="/productos-servicios" className="btn btn-glass">
                Productos y servicios
              </Link>
            </div>
          </div>

          <dl
            className="rise-in mt-14 grid gap-3 sm:grid-cols-3 lg:mt-20"
            style={{ animationDelay: "1200ms" }}
          >
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-3xl border border-ink-border bg-ink-foreground/6 px-6 py-5 backdrop-blur-md"
              >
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

      <section className="container-site grid gap-14 py-20 lg:grid-cols-12 lg:items-center lg:gap-16 lg:py-32">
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
          <Link to="/nosotros" className="group link-arrow mt-10">
            Más sobre nosotros
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <div data-reveal data-reveal-delay={120} className="relative lg:col-span-5">
          <div className="media">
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
          <div className="surface absolute -bottom-6 left-5 flex items-center gap-4 px-6 py-4 shadow-lift lg:-left-8">
            <span className="font-display text-4xl font-semibold tracking-tight text-primary">
              46+
            </span>
            <span className="text-sm leading-snug text-muted-foreground">
              años de
              <br />
              experiencia
            </span>
          </div>
        </div>
      </section>

      <section className="bg-secondary">
        <div className="container-site py-20 lg:py-32">
          <div data-reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <Eyebrow>Productos y servicios</Eyebrow>
              <h2 className="mt-6 max-w-2xl text-3xl leading-[1.1] font-semibold sm:text-4xl lg:text-5xl">
                Del plano a la pieza terminada.
              </h2>
            </div>
            <Link to="/productos-servicios" className="group link-arrow">
              Ver todo
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {[
              { title: "Productos", items: PRODUCTS },
              { title: "Servicios", items: SERVICES },
            ].map((group, groupIndex) => (
              <div
                key={group.title}
                data-reveal
                data-reveal-delay={groupIndex * 140}
                className="surface p-6 sm:p-8 lg:p-10"
              >
                <div className="flex items-center gap-4">
                  <span className="index-badge">0{groupIndex + 1}</span>
                  <h3 className="text-2xl font-semibold lg:text-3xl">{group.title}</h3>
                </div>
                <ul className="mt-6 space-y-1">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="group -mx-3 grid grid-cols-[3.5rem_minmax(0,1fr)] items-center gap-4 rounded-2xl px-3 py-2.5 transition-colors hover:bg-secondary"
                    >
                      <img
                        src={item.image}
                        alt=""
                        loading="lazy"
                        width={56}
                        height={56}
                        className="size-14 rounded-xl object-cover"
                      />
                      <span className="min-w-0 text-base font-medium transition-transform duration-300 group-hover:translate-x-1">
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
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div data-reveal data-reveal-delay={120} className="lg:col-span-5">
            <Eyebrow>Maquinaria</Eyebrow>
            <h2 className="mt-6 text-3xl leading-[1.1] font-semibold sm:text-4xl lg:text-5xl">
              Capacidad instalada para piezas de gran formato.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground lg:text-lg">
              Máquinas, herramientas e instrumentos de medición respaldados por un programa de
              mantenimiento y calibración en laboratorios acreditados.
            </p>
            <ul className="mt-8 space-y-2.5">
              {MACHINES.map((machine) => (
                <li
                  key={machine.name}
                  className="surface flex items-center justify-between gap-4 rounded-2xl px-5 py-3.5"
                >
                  <span className="min-w-0 font-medium">{machine.name}</span>
                  <span className="shrink-0 rounded-full bg-secondary px-3 py-1 text-xs text-muted-foreground">
                    {machine.spec}
                  </span>
                </li>
              ))}
            </ul>
            <Link to="/equipos" className="group link-arrow mt-10">
              Ver todos los equipos
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div data-reveal className="lg:col-span-7">
            <div className="media">
              <img
                src={torno.url}
                alt="Torno paralelo CW62100 en el taller de Servitec"
                data-reveal="image"
                loading="lazy"
                width={1051}
                height={533}
                className="aspect-4/3 w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="container-site">
        <DarkPanel>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div data-reveal className="lg:col-span-7">
              <Eyebrow tone="dark">Sistema de gestión integral</Eyebrow>
              <h2 className="mt-6 text-3xl leading-[1.1] font-semibold sm:text-4xl lg:text-5xl">
                Calidad y seguridad certificadas.
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted lg:text-lg">
                Estamos comprometidos con la calidad y la seguridad. Contamos con certificación bajo
                la norma NTC ISO 9001 y la certificación internacional IQNet; de igual forma,
                nuestro Sistema de Seguridad y Salud en el Trabajo está certificado bajo la norma
                NTC ISO 45001.
              </p>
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

      <section className="container-site py-20 lg:py-28">
        <div data-reveal>
          <Eyebrow>Clientes</Eyebrow>
          <h2 className="mt-6 max-w-2xl text-2xl leading-tight font-semibold sm:text-3xl">
            Empresas que han confiado en nuestro trabajo.
          </h2>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {CLIENTS.map((client, index) => (
            <li key={client} data-reveal data-reveal-delay={index * 50}>
              <div className="surface lift flex h-20 items-center justify-center rounded-2xl px-3 text-center font-display text-lg font-medium text-muted-foreground hover:text-primary">
                {client}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <ClosingCta />
    </>
  );
}
