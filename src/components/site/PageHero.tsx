import type { ReactNode } from "react";

import { AnimatedHeadline } from "./motion";

export type HeroImage = { src: string; alt: string; width: number; height: number };

/** Dark hero shared by every inner page, with an optional framed photo on the right. */
export function PageHero({
  eyebrow,
  title,
  children,
  image,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  image?: HeroImage;
}) {
  return (
    <section className="ink-glow relative isolate overflow-hidden text-ink-foreground">
      <div aria-hidden="true" className="dot-grid absolute inset-0 -z-10" />
      <div
        className={`container-site grid items-center gap-12 py-16 sm:py-20 lg:gap-16 lg:py-24 ${image ? "lg:grid-cols-12" : ""}`}
      >
        <div className={image ? "min-w-0 lg:col-span-7" : "min-w-0"}>
          <div className="rise-in">
            <Eyebrow tone="dark">{eyebrow}</Eyebrow>
          </div>
          <h1 className="mt-6 max-w-4xl text-4xl leading-[1.05] font-semibold sm:text-5xl lg:text-6xl">
            <AnimatedHeadline text={title} delay={100} />
          </h1>
          {children ? (
            <div
              className="rise-in mt-7 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg"
              style={{ animationDelay: "500ms" }}
            >
              {children}
            </div>
          ) : null}
        </div>
        {image ? (
          <div className="rise-in lg:col-span-5" style={{ animationDelay: "350ms" }}>
            <div className="overflow-hidden rounded-3xl shadow-lift ring-1 ring-ink-border">
              <img
                src={image.src}
                alt={image.alt}
                fetchPriority="high"
                width={image.width}
                height={image.height}
                className="ken-burns aspect-4/3 w-full object-cover"
              />
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

/** Small pill label that opens every section. */
export function Eyebrow({
  children,
  tone = "light",
}: {
  children: ReactNode;
  tone?: "light" | "dark";
}) {
  return (
    <p
      className={`eyebrow inline-flex w-fit items-center gap-2.5 rounded-full border px-3.5 py-1.5 ${
        tone === "dark"
          ? "border-ink-border bg-ink-foreground/8 text-ink-foreground"
          : "border-border bg-card text-foreground shadow-soft"
      }`}
    >
      <span
        className={`size-1.5 rounded-full ${tone === "dark" ? "bg-ink-foreground" : "bg-primary"}`}
      />
      {children}
    </p>
  );
}

/** Rounded dark panel that sits inside the page width, for highlighted content. */
export function DarkPanel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`ink-glow relative isolate overflow-hidden rounded-[2rem] px-7 py-14 text-ink-foreground shadow-lift sm:px-12 lg:px-16 lg:py-20 ${className}`}
    >
      <div aria-hidden="true" className="dot-grid absolute inset-0 -z-10" />
      {children}
    </div>
  );
}
