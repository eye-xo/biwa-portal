import { cn } from "@/lib/cn";

/** BIWA Connect wordmark. `tone` adapts to ink vs paper surfaces. */
export function Brand({
  tone = "cream",
  className,
}: {
  tone?: "cream" | "ink";
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-baseline gap-1.5", className)}>
      <span
        className={cn(
          "font-display text-h4 font-medium tracking-tight",
          tone === "cream" ? "text-cream" : "text-ink",
        )}
      >
        BIWA
      </span>
      <span className="font-display text-h4 italic text-gold">Connect</span>
    </span>
  );
}
