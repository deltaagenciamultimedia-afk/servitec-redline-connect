import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

import { CLIENT_LOGOS } from "@/lib/client-logos";

export function ClientLogos() {
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPlaying(!preference.matches);
    const update = () => setPlaying(!preference.matches);
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  return (
    <div className="mt-10" data-testid="client-logos">
      <div className="mb-5 flex items-center justify-between gap-4">
        <span className="eyebrow text-muted-foreground">La confianza nos mueve</span>
        <button
          type="button"
          className="btn btn-light h-10 px-4 text-xs focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          onClick={() => setPlaying((value) => !value)}
        >
          {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
          {playing ? "Pausar logos" : "Animar logos"}
        </button>
      </div>
      <div className="client-logo-window space-y-4" data-playing={playing}>
        {[CLIENT_LOGOS.slice(0, 5), CLIENT_LOGOS.slice(5)].map((row, rowIndex) => (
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