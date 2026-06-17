import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type BadgeTone = "neutral" | "gold" | "success" | "danger" | "ink";

const TONES: Record<BadgeTone, string> = {
  neutral: "bg-ivory-2 text-body-2 border-line",
  gold: "bg-gold-3/50 text-gold-2 border-gold-3",
  success: "bg-success/10 text-success border-success/25",
  danger: "bg-danger/10 text-danger border-danger/25",
  ink: "bg-ink text-cream border-transparent",
};

export function Badge({
  tone = "neutral",
  className,
  ...rest
}: HTMLAttributes<HTMLSpanElement> & { tone?: BadgeTone }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-input border px-2 py-0.5 text-[0.6875rem] font-semibold uppercase tracking-wide",
        TONES[tone],
        className,
      )}
      {...rest}
    />
  );
}
