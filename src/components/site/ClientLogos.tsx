import { CLIENT_LOGOS } from "@/lib/client-logos";

export function ClientLogos() {
  return (
    <div className="mt-10" data-testid="client-logos">
      <div data-reveal className="mb-5">
        <span className="eyebrow text-muted-foreground">La confianza nos mueve</span>
      </div>
      <div data-reveal data-reveal-delay={100} className="client-logo-window space-y-4">
        {[CLIENT_LOGOS.slice(0, 4), CLIENT_LOGOS.slice(4)].map((row, rowIndex) => (
          <div className="client-logo-track" data-reverse={rowIndex === 1} key={rowIndex}>
            {[false, true].map((duplicate) => (
              <ul
                className="client-logo-group"
                key={String(duplicate)}
                aria-hidden={duplicate || undefined}
                aria-label={duplicate ? undefined : `Logos de empresas, fila ${rowIndex + 1}`}
                data-duplicate={duplicate}
              >
                {row.map((client) => (
                  <li key={client.name} className="surface lift client-logo-card group">
                    <img
                      src={client.src}
                      alt={duplicate ? "" : client.name}
                      width={128}
                      height={96}
                      loading="lazy"
                      className="h-24 w-32 object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="mt-2 text-xs font-medium text-muted-foreground">{client.name}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}