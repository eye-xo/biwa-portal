import type { LucideIcon } from "lucide-react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/cn";

/** A single labelled metric. Optional quick-add (+) affordance routes elsewhere. */
export function StatTile({
  label,
  value,
  icon: Icon,
  onAdd,
  hint,
  className,
}: {
  label: string;
  value: string | number;
  icon?: LucideIcon;
  onAdd?: () => void;
  hint?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative rounded-card border border-line bg-paper p-4",
        className,
      )}
    >
      <div className="flex items-start justify-between">
        <span className="flex items-center gap-1.5 text-small text-body-mute">
          {Icon && <Icon className="size-4 text-gold-2" aria-hidden="true" />}
          {label}
        </span>
        {onAdd && (
          <button
            type="button"
            onClick={onAdd}
            aria-label={`Add ${label}`}
            className="rounded-input p-1 text-body-mute transition-colors hover:bg-gold hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <Plus className="size-4" />
          </button>
        )}
      </div>
      <p className="mt-2 font-display text-h2 leading-none text-ink">{value}</p>
      {hint && <p className="mt-1 text-small text-body-mute">{hint}</p>}
    </div>
  );
}
