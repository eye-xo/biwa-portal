import { Flame } from "lucide-react";
import { cn } from "@/lib/cn";

/** 1–5 "how hot is this referral" flame rating. Interactive when onChange given. */
export function Rating({
  value,
  onChange,
  readOnly,
  size = "md",
  className,
}: {
  value: number;
  onChange?: (value: 1 | 2 | 3 | 4 | 5) => void;
  readOnly?: boolean;
  size?: "sm" | "md";
  className?: string;
}) {
  const iconSize = size === "sm" ? "size-4" : "size-6";
  return (
    <div className={cn("flex items-center gap-1", className)} role="radiogroup">
      {([1, 2, 3, 4, 5] as const).map((n) => {
        const on = n <= value;
        const interactive = !readOnly && onChange;
        return (
          <button
            key={n}
            type="button"
            disabled={!interactive}
            aria-label={`${n} of 5`}
            aria-checked={n === value}
            role="radio"
            onClick={() => onChange?.(n)}
            className={cn(
              "rounded-input transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
              interactive && "hover:scale-110",
              !interactive && "cursor-default",
            )}
          >
            <Flame
              className={cn(
                iconSize,
                on ? "fill-gold text-gold" : "text-line",
              )}
            />
          </button>
        );
      })}
    </div>
  );
}
