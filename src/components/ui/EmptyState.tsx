import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-card border border-dashed border-line bg-ivory/40 px-6 py-12 text-center",
        className,
      )}
    >
      {Icon && (
        <span className="mb-4 inline-flex size-12 items-center justify-center rounded-full bg-ivory-2 text-body-mute">
          <Icon className="size-6" aria-hidden="true" />
        </span>
      )}
      <p className="font-display text-h4 text-ink">{title}</p>
      {description && (
        <p className="mt-1.5 max-w-sm text-body text-body-mute">{description}</p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
