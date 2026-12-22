import logo from "@/assets/logo-servitec-transparente.png.asset.json";
import footerLogo from "@/assets/logo-servitec-pie.png.asset.json";
import { cn } from "@/lib/utils";

/** Full logo for light surfaces (header). */
export function Logo({ className }: { className?: string }) {
  return (
    <img
      src={logo.url}
      alt="Servitec"
      width={1602}
      height={450}
      className={cn("h-11 w-auto sm:h-12", className)}
    />
  );
}

/** Full metallic logo supplied for dark surfaces. */
export function LogoOnDark({ className }: { className?: string }) {
  return (
    <img
      src={footerLogo.url}
      alt="Servitec"
      width={1602}
      height={450}
      loading="lazy"
      className={cn("h-auto w-56 max-w-full", className)}
    />
  );
}
