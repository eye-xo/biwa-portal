import { type ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "ghost"
  | "ghost-cream"
  | "danger";
export type ButtonSize = "sm" | "md" | "lg";

const VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-gold text-ink hover:bg-gold-2",
  secondary:
    "bg-transparent text-ink border border-line hover:border-ink/40 hover:bg-ivory",
  ghost: "bg-transparent text-body-2 hover:text-ink hover:bg-ivory",
  "ghost-cream":
    "bg-transparent text-cream border border-cream/30 hover:border-gold hover:text-gold",
  danger: "bg-transparent text-danger border border-danger/30 hover:bg-danger/5",
};

const SIZES: Record<ButtonSize, string> = {
  sm: "px-3 py-2 text-small gap-1.5",
  md: "px-5 py-3 text-[0.875rem] gap-2",
  lg: "px-6 py-3.5 text-[0.9375rem] gap-2",
};

const BASE =
  "inline-flex items-center justify-center rounded-input font-sans font-semibold leading-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-paper disabled:opacity-50 disabled:pointer-events-none";

export function buttonClasses(opts: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}): string {
  return cn(
    BASE,
    VARIANTS[opts.variant ?? "primary"],
    SIZES[opts.size ?? "md"],
    opts.className,
  );
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant, size, className, type = "button", ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={buttonClasses({ variant, size, className })}
      {...rest}
    />
  );
});
