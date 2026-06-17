import { STAT_PERIODS } from "@/lib/constants";
import type { StatPeriod } from "@/types";
import { cn } from "@/lib/cn";

/** Segmented 6m / 12m / Lifetime control. */
export function PeriodToggle({
  value,
  onChange,
  className,
}: {
  value: StatPeriod;
  onChange: (value: StatPeriod) => void;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "inline-flex rounded-input border border-line bg-ivory/60 p-0.5",
        className,
      )}
    >
      {STAT_PERIODS.map((p) => {
        const active = p.value === value;
        return (
          <button
            key={p.value}
            type="button"
            onClick={() => onChange(p.value)}
            aria-pressed={active}
            className={cn(
              "rounded-[3px] px-3 py-1.5 text-small font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
              active
                ? "bg-ink text-cream"
                : "text-body-mute hover:text-body",
            )}
          >
            {p.label}
          </button>
        );
      })}
    </div>
  );
}
