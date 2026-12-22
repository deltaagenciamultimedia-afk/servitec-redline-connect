import logo from "@/assets/logo-servitec-transparente.png.asset.json";
import gear from "@/assets/servitec-engranaje.png.asset.json";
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

/** Gear with a light wordmark, for dark surfaces where the steel lettering would not read. */
export function LogoOnDark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <img src={gear.url} alt="" width={256} height={256} loading="lazy" className="size-12" />
      <span className="font-display text-xl font-bold tracking-[0.16em]">SERVITEC</span>
    </span>
  );
}
