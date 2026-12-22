import logo from "@/assets/logo-servitec-actualizado.png.asset.json";
import { cn } from "@/lib/utils";

/** Full logo for light surfaces (header). */
export function Logo({ className }: { className?: string }) {
  return (
    <img
      src={logo.url}
      alt="Servitec"
      width={508}
      height={368}
      className={cn("h-14 w-auto sm:h-16", className)}
    />
  );
}

/** Full logo supplied for dark surfaces. */
export function LogoOnDark({ className }: { className?: string }) {
  return (
    <img
      src={logo.url}
      alt="Servitec"
      width={508}
      height={368}
      loading="lazy"
      className={cn("h-auto w-52 max-w-full", className)}
    />
  );
}
