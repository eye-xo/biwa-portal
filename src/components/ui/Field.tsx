import type { ReactNode } from "react";
import { useId } from "react";
import { cn } from "@/lib/cn";

interface FieldProps {
  label: string;
  htmlFor?: string;
  required?: boolean;
  error?: string;
  hint?: string;
  className?: string;
  children: (id: string) => ReactNode;
}

/** Labelled form-control wrapper with consistent error + hint rendering. */
export function Field({
  label,
  required,
  error,
  hint,
  className,
  children,
}: FieldProps) {
  const id = useId();
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-small font-semibold text-body">
        {label}
        {required && <span className="text-gold"> *</span>}
      </label>
      {children(id)}
      {error ? (
        <p className="text-small text-danger">{error}</p>
      ) : hint ? (
        <p className="text-small text-body-mute">{hint}</p>
      ) : null}
    </div>
  );
}
