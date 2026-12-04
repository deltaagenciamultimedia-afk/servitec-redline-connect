import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-border">
      <div className="container-site py-16 sm:py-20 lg:py-28">
        <p className="eyebrow flex items-center gap-3 text-primary">
          <span className="h-px w-8 bg-primary" />
          {eyebrow}
        </p>
        <h1 className="rise-in mt-6 max-w-4xl text-4xl leading-[1.05] font-semibold sm:text-5xl lg:text-7xl">
          {title}
        </h1>
        {children ? (
          <div className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {children}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function Eyebrow({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  return (
    <p
      className={`eyebrow flex items-center gap-3 ${tone === "dark" ? "text-steel" : "text-primary"}`}
    >
      <span className={`h-px w-8 ${tone === "dark" ? "bg-steel" : "bg-primary"}`} />
      {children}
    </p>
  );
}
