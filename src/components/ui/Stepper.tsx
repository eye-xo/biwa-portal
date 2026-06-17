import { Check } from "lucide-react";
import { cn } from "@/lib/cn";

/** Horizontal numbered step indicator for multi-step flows (visitor invite). */
export function Stepper({
  steps,
  current,
  className,
}: {
  steps: string[];
  current: number;
  className?: string;
}) {
  return (
    <ol className={cn("flex items-center", className)}>
      {steps.map((label, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <li key={label} className="flex flex-1 items-center last:flex-none">
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-full border text-small font-semibold transition-colors",
                  done && "border-gold bg-gold text-ink",
                  active && "border-gold text-gold-2",
                  !done && !active && "border-line text-body-mute",
                )}
              >
                {done ? <Check className="size-4" /> : i + 1}
              </span>
              <span
                className={cn(
                  "hidden text-small font-medium sm:inline",
                  active ? "text-ink" : "text-body-mute",
                )}
              >
                {label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <span
                className={cn(
                  "mx-3 h-px flex-1",
                  done ? "bg-gold" : "bg-line",
                )}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
