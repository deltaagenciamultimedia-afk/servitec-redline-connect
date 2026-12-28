import { CLIENT_LOGOS } from "@/lib/client-logos";

export function ClientLogos() {
  return (
    <div className="mt-10" data-testid="client-logos">
      <div data-reveal className="mb-5">
        <span className="eyebrow text-muted-foreground">La confianza nos mueve</span>
      </div>
      <ul
        className="client-logo-grid"
        aria-label="Logos de empresas"
      >
        {CLIENT_LOGOS.map((client) => (
          <li key={client.name} className="surface lift client-logo-card group">
            <img
              src={client.src}
              alt={client.name}
              width={128}
              height={96}
              loading="lazy"
              className="h-24 w-32 max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
            />
            <span className="mt-2 text-center text-xs font-medium text-muted-foreground">
              {client.name}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
