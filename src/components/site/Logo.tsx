import mark from "@/assets/servitec-mark.png.asset.json";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <img src={mark.url} alt="" width={40} height={40} className="size-9 object-contain" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.05rem] font-bold tracking-[0.16em]">SERVITEC</span>
        <span className="eyebrow mt-1 text-[0.58rem] opacity-60">Industria metalmecánica</span>
      </span>
    </span>
  );
}
